import api from './api.js';

export const uploadImage=async(imageData)=>{
    try {
          const { id, file } = imageData;

    if (!id || !file) throw new Error("Missing id or image file");
       const formData = new FormData();
    formData.append("file", file);
    const res=await api.post(`/cloud/upload/${id}`,formData,{
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
    } catch (error) {
        console.log(error);
        throw new Error('Image upload failed');
    }
}
export const getUserInfo=async(id)=>{
    try {
        const res=await api.get(`/user/${id}`);
        return res;
    } catch (error) {
        console.log(error);
        throw new Error('Cant find user')
    }
}
export const handleJob=async(jobData)=>{
    try {
        const response=await api.post(`/jobs/create`,jobData);
        console.log(response);
        return response;
    } catch (error) {
        console.log(error);
        throw new Error("creating job failed");
    }
}
export const getPostedJob=async(id)=>{
    try {
        const response=await api.get(`/jobs/${id}`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw new Error("Cant find job")
    }
}
export const gettAllWorkers=async()=>{
    try {
    const response=await api.get(`/user/`);
    return response.data;
    } catch (error) {
        console.error(error);
        throw new Error("Cant find workers")
    }
}
export const getJobs=async()=>{
    try {
        const response=await api.get(`/jobs/`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw new Error("Cant find any jobs");
    }
}
export const applyJob=async(dataJ)=>{
    try {
        const response=await api.post(`/jobs/apply/${dataJ.workerId}`,{jobId:dataJ.jobId,employerId:dataJ.employerId});
        return response;
    } catch (error) {
        console.error(error);
        throw new Error("unable to apply to job");
    }        
}
export const getUserApplied=async(id)=>{
    try {
        const userApplied=await api.get(`/jobs/userApply/${id}`);
        return userApplied.data;
    } catch (error) {
        console.log(error);
    }
}
  export const handleLogout=async()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("imageUrl");
        localStorage.removeItem("userName");
        window.location.href="/login";
    }
export const deleteJob=async(jobId)=>{
    try {
        const response=await api.delete(`/jobs/${jobId}`);
        console.log(response);
        return response.data;
    } catch (error) {
        console.error(error);
        throw new Error("Failed to delete job");
    }
}
export const deleteApplication=async(appliId)=>{
    try {
        const deletedAppli=await api.delete(`/jobs/application/${appliId}`);
        return deletedAppli.data;
    } catch (error) {
        console.log(error);
        throw new Error("Failed to delete application");
    }
}