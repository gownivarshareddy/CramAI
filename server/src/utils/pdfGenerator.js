const PDFDocument = require("pdfkit");


const generatePDF = (data, res) => {

    const doc = new PDFDocument();


    res.setHeader(
        "Content-Type",
        "application/pdf"
    );


    res.setHeader(
        "Content-Disposition",
        `attachment; filename=${data.topic}-notes.pdf`
    );


    doc.pipe(res);


    doc
    .fontSize(22)
    .text(
        `${data.topic} Study Notes`,
        {
            align:"center"
        }
    );


    doc.moveDown();


    doc
    .fontSize(16)
    .text("Summary");


    data.summary.forEach(item=>{

        doc
        .fontSize(12)
        .text(`• ${item}`);

    });



    doc.moveDown();


    doc
    .fontSize(16)
    .text("Key Concepts");


    data.keyConcepts.forEach(item=>{

        doc
        .fontSize(12)
        .text(`• ${item}`);

    });



    doc.end();

};


module.exports = generatePDF;