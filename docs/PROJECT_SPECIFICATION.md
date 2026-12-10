# **Doctor Tracker – Project Specification** 

## **1. Project Overview** 

Doctor Tracker is a secure administrative web application that allows <mark>authenticated users to manage doctors and their corresponding patients. The system focuses on performance optimization, clean UX, and data</mark> visualization. 



## **2. Core Features** 

### **2.1 Authentication** 

- <mark>Only authenticated users can access the portal.</mark> 

- <mark>Implement secure login functionality.</mark> 

- <mark>Protect all routes using proper authentication and authorization mechanisms.</mark> 



### **2.2 Doctor Management** 

- <mark>Admin can:</mark> 

   - <mark>Create a doctor with the following information:</mark> 

      - <mark>Name</mark> 

      - <mark>specialization</mark> 

||■ hospital|
|---|---|
||■ Phone|
||■ Email|
|○|View a list of all doctors.|
|○|Search doctors.|
|○|Filter doctors (date-wise and other relevant filters).|
|○|Paginate doctor records.|
|○|View corresponding patients for each doctor.|
|○|Add new patients under a specific doctor.|
|○|Delete patients from the doctor’s patient list.|
|**2.3 Patient**|**Management**|
|● Dedi|cated Patient Page:|
|○|List all patients.|
|○|Edit patient information.|
|○|Delete patients.|
|○|Implement:|



- <mark>Pagination</mark> 

- <mark>Search functionality ■ Filtering (date-wise, patient-condition and other relevant filters)</mark> 



## **3. Dashboard & Data Visualization** 

- <mark>Admin Dashboard should include: ○ Visual representation of data. ○ Analytics such as: ■ Total doctors ■ Total patients ■ Patients per doctor ■ Date-based statistics</mark> 

- <mark>Charts and graphs (any suitable analytics library may be used).</mark> 

- <mark>● Focus on: ○ Clean data aggregation ○ Optimized query performance ○ Meaningful visual insights</mark> 



## **4. UI/UX Requirements** 

- <mark>The UI must be modern and visually appealing.</mark> 

- <mark>Demonstrate strong frontend skills.</mark> 

- <mark>Ensure: ○ Clean layout ○ Proper spacing and hierarchy ○ Responsive design ○ Smooth navigation</mark> 

- <mark>Good user experience (UX best practices)</mark> 

- <mark>● Clear navigation between:</mark> 

   - <mark>Dashboard ○ Doctors ○ Patients</mark> 



## **5. Performance & Optimization** 

- <mark>Optimize database queries for:</mark> 

||○|Searching|
|---|---|---|
||○|Filtering|
||○|Pagination|
|●|Imple|ment best practices:|
||○|Proper indexing in MongoDB|
||○|Efficient query patterns|
||○|Avoid unnecessary re-renders|
||○<br>○|Clean folder structure<br>Reusable components|
||○|API validation and error handling|
|**6. T**|**ech**|**Stack**|
|The|project|must be implemented using:|
|●|**Fron**<br>appli<br>**Fron**|**tend & Backend Framework:**Next.js (Full-stack inside Next.js<br>cation)<br>**tend:**Next.js (separate client application)|
|●|<br> **Data**<br>**Back**|<br>**base:**MongoDB<br>**end:**Node.js, Express (separate standalone server)|
|<br>●|<br> **Back**<br>**Data**|<br>**end Technologies:**Nodejs Express (integrated within Nextjs<br>**base:**MongoDB|
|<br>●|<br>archit<br>RES<br>**API:** <br>with|.,    .<br>ecture)<br>Tful API design principles<br>RESTful API design principles (frontend communicates<br>backend over REST endpoints)|



- <mark>Proper state management and data fetching strategies</mark> 



## **7. Evaluation Criteria** 

The project will be evaluated based on: 

- <mark>Code structure and cleanliness ● Query optimization ● UX/UI quality</mark> 

- <mark>Data visualization implementation</mark> 

- <mark>Performance efficiency</mark> 

- <mark>Authentication implementation</mark> 

- <mark>Use of best practices in Next.js and MongoDB</mark> 

- <mark>Scalability considerations</mark> 

**README Requirements (Standardized Template)** 

<mark>The README.md is the primary technical documentation. It must include:</mark> 

**<mark>Section Requirement</mark>** 

|**Description**|A one-paragraph "Elevator Pitch" for the app's purpose.|
|---|---|
|**Setup Guide**|Step-by-step local installation. Must include an<br>.env.examplefile.|
|**System**<br>**Architecture**|A high-level overview of the data flow and service<br>interactions.|
|**Technical**<br>**Decisions**|Deep dive into 2 specific decisions (e.g., "Why we<br>chose Redux over Context API").|
|**Visual Evidence**|High-quality screenshots of the UI (Desktop & Mobile<br>views).|



#### **Submit your project link and github repo with credentials if required.** 

