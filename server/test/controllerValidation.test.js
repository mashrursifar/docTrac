const test = require("node:test");
const assert = require("node:assert/strict");
const Doctor = require("../src/models/Doctor");
const Patient = require("../src/models/Patient");
const { login } = require("../src/controllers/authController");
const {
    getPatientsPerDoctor,
    getRegistrations,
} = require("../src/controllers/dashboardController");
const { getDoctorPatients } = require("../src/controllers/doctorController");
const { getDhakaDateParts, formatDateKey } = require("../src/utils/dateUtils");
const { patientSchema } = require("../src/utils/patientValidation");

const makeResponse = () => ({
    statusCode: 200,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(body) {
        this.body = body;
        return this;
    },
});

test("patient validation enforces a realistic age range", () => {
    const validPatient = {
        name: "A Patient",
        age: 40,
        gender: "Other",
        phone: "1234567",
        condition: "Other",
        doctor: "507f1f77bcf86cd799439011",
    };

    assert.equal(patientSchema.safeParse(validPatient).success, true);
    assert.equal(patientSchema.safeParse({ ...validPatient, age: 151 }).success, false);
});

test("login returns a validation response for malformed input without querying users", async (t) => {
    const User = require("../src/models/User");
    const originalUserFindOne = User.findOne;
    t.after(() => {
        User.findOne = originalUserFindOne;
    });
    User.findOne = () => {
        throw new Error("Invalid login input reached the database");
    };

    const response = makeResponse();
    await login({ body: { email: 42, password: "x" } }, response);

    assert.equal(response.statusCode, 400);
    assert.equal(response.body.success, false);
});

test("patient distribution is built from doctors and can represent zero patients", async (t) => {
    const originalAggregate = Doctor.aggregate;
    let pipeline;
    t.after(() => {
        Doctor.aggregate = originalAggregate;
    });
    Doctor.aggregate = async (value) => {
        pipeline = value;
        return [{ doctorId: "doctor-1", doctorName: "Dr. New", totalPatients: 0 }];
    };

    const response = makeResponse();
    await getPatientsPerDoctor({}, response);

    assert.equal(pipeline[0].$lookup.from, "patients");
    assert.equal(pipeline[0].$lookup.pipeline[0].$count, "totalPatients");
    assert.equal(response.body.data[0].totalPatients, 0);
});

test("registration responses fill empty buckets for each supported period", async (t) => {
    const originalAggregate = Patient.aggregate;
    let pipeline;
    t.after(() => {
        Patient.aggregate = originalAggregate;
    });
    Patient.aggregate = async (value) => {
        pipeline = value;
        return [];
    };

    const today = getDhakaDateParts();
    for (const [period, expectedLength] of [
        ["week", 7],
        ["month", 30],
        ["year", today.month],
    ]) {
        const response = makeResponse();
        await getRegistrations({ query: { period } }, response);

        assert.ok(pipeline[0].$match.createdAt.$gte instanceof Date);
        assert.equal(response.body.data.length, expectedLength);
        assert.ok(response.body.data.every(({ totalPatients }) => totalPatients === 0));
    }

    const lastDate = makeResponse();
    await getRegistrations({ query: { period: "week" } }, lastDate);
    assert.equal(lastDate.body.data.at(-1).date, formatDateKey(getDhakaDateParts()));
});

test("doctor patient endpoint reports pagination totals", async (t) => {
    const originals = {
        findDoctor: Doctor.findById,
        findPatients: Patient.find,
        countPatients: Patient.countDocuments,
    };
    t.after(() => {
        Doctor.findById = originals.findDoctor;
        Patient.find = originals.findPatients;
        Patient.countDocuments = originals.countPatients;
    });

    Doctor.findById = () => ({
        select: async () => ({ _id: "507f1f77bcf86cd799439011", name: "Dr. Test" }),
    });
    let requestedSkip;
    const query = {
        populate() { return this; },
        sort() { return this; },
        skip(value) { requestedSkip = value; return this; },
        limit() { return this; },
        lean: async () => [{ _id: "patient-11", doctor: { name: "Dr. Test" } }],
    };
    Patient.find = () => query;
    Patient.countDocuments = async () => 11;

    const response = makeResponse();
    await getDoctorPatients(
        {
            params: { id: "507f1f77bcf86cd799439011" },
            query: { page: "2", limit: "10" },
        },
        response
    );

    assert.equal(requestedSkip, 10);
    assert.equal(response.body.pagination.totalRecords, 11);
    assert.equal(response.body.pagination.totalPages, 2);
});
