import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.NODEMAILER_AUTH_USER,
        pass: process.env.NODEMAILER_AUTH_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
})

interface EmailData {
    to: string;
    subject: string;
    text: string;
    html?: string;
}

export const sendMail = ({ to, subject, text, html }: EmailData) => {
    transport.sendMail({
        from: process.env.NODEMAILER_SENDER,
        to,
        subject,
        text,
        html
    }, (error) => {
        if (error) {
            console.log(error)
        }

        transport.close()
    })
}