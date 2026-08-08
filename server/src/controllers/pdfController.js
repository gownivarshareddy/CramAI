const fs = require("fs");
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");

const {
  generateStudyContent,
} = require("../services/openRouterService");

const StudySession = require("../models/StudySession");


// =====================================
// Upload PDF
// =====================================

exports.uploadPDF = async (req, res) => {
  try {
    console.log("=================================");
    console.log("========== PDF UPLOAD ============");
    console.log("=================================");

    console.log(
      "FILE:",
      req.file?.originalname
    );

    console.log(
      "MIME:",
      req.file?.mimetype
    );

    console.log(
      "SIZE:",
      req.file?.size
    );

    console.log(
      "PATH:",
      req.file?.path
    );

    console.log(
      "USER:",
      req.user?._id
    );


    // =====================================
    // Check authentication
    // =====================================

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }


    // =====================================
    // Check uploaded file
    // =====================================

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file is required",
      });
    }


    // =====================================
    // Check file path
    // =====================================

    if (!req.file.path) {
      return res.status(400).json({
        success: false,
        message: "Uploaded PDF path is missing",
      });
    }


    // =====================================
    // Check file exists
    // =====================================

    if (!fs.existsSync(req.file.path)) {
      return res.status(400).json({
        success: false,
        message: "Uploaded PDF file was not found",
      });
    }


    // =====================================
    // Read PDF from disk
    // =====================================

    const pdfBuffer = fs.readFileSync(
      req.file.path
    );


    console.log(
      "PDF BUFFER SIZE:",
      pdfBuffer.length
    );


    // =====================================
    // Empty PDF check
    // =====================================

    if (
      !pdfBuffer ||
      pdfBuffer.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "PDF file is empty",
      });
    }


    // =====================================
    // Load PDF
    // =====================================

    console.log(
      "Loading PDF..."
    );

    const loadingTask =
      pdfjsLib.getDocument({
        data: new Uint8Array(pdfBuffer),
      });


    const pdf =
      await loadingTask.promise;


    console.log(
      "PDF PAGES:",
      pdf.numPages
    );


    // =====================================
    // Extract PDF text
    // =====================================

    let pdfText = "";


    for (
      let pageNumber = 1;
      pageNumber <= pdf.numPages;
      pageNumber++
    ) {

      console.log(
        `Reading page ${pageNumber}/${pdf.numPages}`
      );


      const page =
        await pdf.getPage(
          pageNumber
        );


      const content =
        await page.getTextContent();


      const pageText =
        content.items
          .map(
            (item) =>
              item.str || ""
          )
          .join(" ");


      pdfText +=
        pageText + "\n";
    }


    // =====================================
    // Check extracted text
    // =====================================

    if (
      !pdfText ||
      pdfText.trim().length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Unable to extract text from this PDF. The PDF may contain scanned images instead of selectable text.",
      });
    }


    // =====================================
    // Clean PDF text
    // =====================================

    pdfText =
      pdfText
        .replace(/\s+/g, " ")
        .trim();


    // =====================================
    // Limit AI input
    // =====================================

    pdfText =
      pdfText.substring(
        0,
        50000
      );


    console.log(
      "PDF TEXT LENGTH:",
      pdfText.length
    );


    console.log(
      "PDF TEXT PREVIEW:",
      pdfText.substring(
        0,
        500
      )
    );


    // =====================================
    // Generate AI Content
    // =====================================

    console.log(
      "Generating AI study content..."
    );


    const aiResponse =
      await generateStudyContent(
        pdfText
      );


    if (!aiResponse) {

      console.error(
        "AI returned empty response"
      );

      return res.status(500).json({
        success: false,
        message:
          "AI generation failed",
      });
    }


    console.log(
      "AI RESPONSE RECEIVED"
    );


    // =====================================
    // Save Study Session
    // =====================================

    const session =
      await StudySession.create({

        user:
          req.user._id,

        pdfName:
          req.file.filename,

        topic:
          aiResponse.topic ||
          req.file.originalname,

        difficulty:
          "Easy",

        questions:
          aiResponse.quiz?.length ||
          10,

        flashcardsCount:
          aiResponse.flashcards?.length ||
          10,

        summary:
          aiResponse.summary ||
          [],

        keyConcepts:
          aiResponse.keyConcepts ||
          [],

        importantQuestions:
          aiResponse.importantQuestions ||
          [],

        twoMarkQuestions:
          aiResponse.twoMarkQuestions ||
          [],

        fiveMarkQuestions:
          aiResponse.fiveMarkQuestions ||
          [],

        flashcards:
          aiResponse.flashcards ||
          [],

        quiz:
          aiResponse.quiz ||
          [],

      });


    console.log(
      "SESSION SAVED:",
      session._id
    );


    // =====================================
    // Send Response
    // =====================================

    return res.status(200).json({

      success: true,

      message:
        "PDF processed successfully",

      sessionId:
        session._id,

      topic:
        session.topic,

      pdfName:
        session.pdfName,

      summary:
        session.summary,

      keyConcepts:
        session.keyConcepts,

      importantQuestions:
        session.importantQuestions,

      twoMarkQuestions:
        session.twoMarkQuestions,

      fiveMarkQuestions:
        session.fiveMarkQuestions,

      flashcards:
        session.flashcards,

      quiz:
        session.quiz,

    });


  } catch (error) {

    console.error(
      "================================="
    );

    console.error(
      "❌ PDF ERROR:"
    );

    console.error(
      error
    );

    console.error(
      "================================="
    );


    return res.status(500).json({

      success: false,

      message:
        error.message ||
        "PDF processing failed",

    });
  }
};