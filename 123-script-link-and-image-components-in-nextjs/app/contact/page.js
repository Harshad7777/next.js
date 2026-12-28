import React from 'react'
import Script from 'next/script'


const contact = () => {
  return (
    <div>
        <Script id="contact-alert">
         {`alert('Welcome to contact page!');`}     
        </Script>
      this is contact page
    </div>
  )
}

export default contact

export const metadata = {
  title: "Contact Facebook",
  description: "this is a contact facebook and we can connect with the world",
};
