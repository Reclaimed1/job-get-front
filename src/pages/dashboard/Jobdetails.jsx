import { useLocation } from "react-router-dom"
export default function Jobdetails(){
    const location = useLocation();
  const job = location.state; 
  console.log(job);
    return(
        <div className="h-screen w-full flex justify-center items-center">
            <div className="flex flex-col items-center min-w-[800px] h-[700px] rounded-xl bg-gray-100" >
                <h1 className="font-[700] text-[28px]/[100px]">Job Details</h1>
               <table className="mt-4">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="px-4 py-2">Title</th>
                        <th className="px-4 py-2">Description</th>
                        <th className="px-4 py-2">Category</th>
                        <th className="px-4 py-2">City</th>
                        <th className="px-4 py-2">Pay Rate</th>
                        <th className="px-4 py-2">Job Type</th>
                        <th className="px-4 py-2">Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="px-4 py-2">{job.title}</td>
                        <td className="px-4 w-[250px] py-2">{job.description}</td>
                        <td className="px-4 py-2">{job.category}</td>
                        <td className="px-4 py-2">{job.city}</td>
                        <td className="px-4 py-2">{job.payRate}</td>
                        <td className="px-4 py-2">{job.jobType}</td>
                        <td className="px-4 py-2">{job.status}</td>
                    </tr>
                </tbody>
               </table>

               <div className="mt-5 w-full flex flex-col items-center">
                <h1 className="font-[500] text-[20px]/[100px]">Applicants</h1>
                {job.applicants && job.applicants.length > 0 ? (job.applicants.map((appli)=>{
                    <div key={appli._id}>
                        <div>{appli.name}</div>
                    </div>
                })):(<p className="text-canter text-gray-500 italic">No applicants yet........</p>)}
               </div>
            </div>
        </div>
    )
}