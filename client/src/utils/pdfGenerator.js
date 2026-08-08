import jsPDF from "jspdf";


// ===============================
// Generate Study Notes PDF
// ===============================

export const generatePDF = (studyData) => {

  const doc = new jsPDF();


  let y = 20;


  // Title
  doc.setFontSize(20);

  doc.text(
    `CramAI - ${studyData.topic}`,
    20,
    y
  );


  y += 15;


  doc.setFontSize(12);


  doc.text(
    "AI Generated Exam Revision Notes",
    20,
    y
  );


  y += 15;



  // Summary

  doc.setFontSize(16);

  doc.text(
    "Quick Revision Notes",
    20,
    y
  );


  y += 10;


  doc.setFontSize(11);


  studyData.summary?.forEach(
    (item,index)=>{


      const text =
      `${index+1}. ${item}`;


      const lines =
      doc.splitTextToSize(
        text,
        170
      );


      doc.text(
        lines,
        20,
        y
      );


      y += lines.length * 7;


      // New page handling

      if(y > 270){

        doc.addPage();

        y = 20;

      }


    }
  );




  // Key Concepts


  y += 10;


  doc.setFontSize(16);


  doc.text(
    "Important Concepts",
    20,
    y
  );


  y += 10;


  doc.setFontSize(11);



  studyData.keyConcepts?.forEach(
    (item,index)=>{


      const text =
      `${index+1}. ${item}`;


      const lines =
      doc.splitTextToSize(
        text,
        170
      );


      doc.text(
        lines,
        20,
        y
      );


      y += lines.length * 7;


      if(y > 270){

        doc.addPage();

        y = 20;

      }


    }
  );





  // Questions


  if(
    studyData.importantQuestions?.length > 0
  ){


    y += 10;


    doc.setFontSize(16);


    doc.text(
      "Important Questions",
      20,
      y
    );


    y += 10;


    doc.setFontSize(11);



    studyData.importantQuestions.forEach(
      (q,index)=>{


        const text =
        `${index+1}. ${q}`;


        const lines =
        doc.splitTextToSize(
          text,
          170
        );


        doc.text(
          lines,
          20,
          y
        );


        y += lines.length * 7;


        if(y > 270){

          doc.addPage();

          y = 20;

        }


      }
    );


  }




  // Save PDF

  doc.save(
    `${studyData.topic}_CramAI_Notes.pdf`
  );


};