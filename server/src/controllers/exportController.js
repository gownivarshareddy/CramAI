const StudySession = require("../models/StudySession");
const generatePDF = require("../utils/pdfGenerator");


// =====================================
// Export Study Session PDF
// GET /api/export/:id
// =====================================

exports.exportStudyPDF = async (req, res) => {

    try {


        const session = await StudySession.findOne({

            _id: req.params.id,

            user: req.user.id

        });



        if(!session){

            return res.status(404).json({

                success:false,

                message:"Study session not found"

            });

        }



        generatePDF(

            {
                topic: session.topic,

                summary: session.summary || [],

                keyConcepts: session.keyConcepts || []

            },

            res

        );



    }
    catch(error){

        console.log(
            "PDF EXPORT ERROR:",
            error
        );


        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};