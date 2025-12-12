import nodemailer from "nodemailer";

const sendCertificateMalier = async(email,jpgPath,pdfPath) => {
    const transporter = nodemailer.createTransport({
        service:"gmail",
         auth: {
            user: "yourgmail@gmail.com",
            pass: "your-app-password"     
        }
    })

    await transporter.sendMail({
         from: '"Certificate System" <yourgmail@gmail.com>',
        to: email,
        subject: "Your Certificate",
        text: "Please find attached your certificate in JPG and PDF format.",
        attachments: [
            { filename: "certificate.pdf", path: pdfPath },
            { filename: "certificate.jpg", path: jpgPath }
        ]
    });
    return true;
};

export default sendCertificateMalier;