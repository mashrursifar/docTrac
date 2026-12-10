import DoctorDetails from "@/components/doctors/DoctorDetails";

export default async function DoctorDetailsPage({ params }) {
  const { id } = await params;
  return <DoctorDetails key={id} doctorId={id} />;
}
