import API from "../api/axios";



// =====================================
// Upload PDF for AI Processing
// POST /api/pdf/upload
// =====================================


export const uploadPDF = async(file)=>{


    try{


        const formData = new FormData();



        formData.append(
            "pdf",
            file
        );






        const response = await API.post(

            "/pdf/upload",

            formData

        );





        return response.data;



    }

    catch(error){



        console.log(

            "PDF UPLOAD SERVICE ERROR:",

            error

        );




        throw error;



    }


};