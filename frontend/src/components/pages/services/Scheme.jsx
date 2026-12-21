import React from 'react'
import './Services.css';
import Navbar from '../navbar/Navbar';
import Footer from '../footer/Footer';

const Scheme = () => {
  return (
   <>
    <Navbar />
    <h2 className='scheme-heading'>Government Scheme & Subsidiaries</h2>

   <div className='scheme-container'>
   <div className='govt-flex'>

<h3>For Agriculture</h3>

<div className="scheme-flex">
   <h4>Pradhan Mantri Fasal Bima Yojana (PMFBY)</h4>
    <p>Objectives: To protect farmers against financial loss due to crop failure and promote resilience in agriculture.</p>
    <p>Features: Crop insurance scheme providing comprehensive insurance coverage against crop failure due to natural calamities, pests, and diseases.</p>
</div>

   <div className="scheme-flex">
   <h4>Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)</h4>
    <p>Features: Direct income support of ₹6,000 annually to eligible small and marginal farmers.</p>
    <p>Objectives: To provide financial assistance to farmers and support their agricultural needs</p>
   </div>

    <div className="scheme-flex">
    <h4>Soil Health Card Scheme</h4>
    <p>Objectives: To promote sustainable soil management and encourage balanced fertilizer use</p>
    <p>Features: Aims to provide farmers with soil health cards containing information on soil nutrient status and recommendations for appropriate fertilizers</p>
    </div>

    <div className="scheme-flex">
    <h4>Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)</h4>
    <p>Objectives: To improve water use efficiency and ensure better water resource management in agriculture</p>
    <p>Features: Focuses on irrigation and water conservation, promoting efficient water use and increasing cultivated areas under assured irrigation.</p>
    </div>

    <div className="scheme-flex">
    <h4>National Agriculture Market (eNAM)</h4>
    <p>Objectives: To enable farmers to get fair prices and transparent transactions through a centralized marketplace.</p>
    <p>Features: An online trading platform for agricultural commodities, providing a unified national market for farmers and traders</p>
    </div>

    <div className="scheme-flex">
    <h4>Kisan Credit Card (KCC)</h4>
    <p>Objectives: To ensure farmers have access to affordable credit to support their farming activities</p>
    <p>Features: Provides farmers with credit for agricultural purposes at low-interest rates, with flexible repayment options</p>
    </div>

   </div>
   
   <div className='govt-flex'>
   <h3>For Security</h3>

   <div className="scheme-flex">
    <h4>Crop Insurance Schemes</h4>
    <p>Objective: To protect farmers against crop loss due to unforeseen events such as natural disasters, pests, or disease</p>
    <p>Features: Provides financial compensation to farmers who experience crop loss. Often, these schemes require farmers to pay premiums based on crop type and risk factors. Compensation is typically calculated based on the extent of the loss and the coverage selected by the farmer.</p>
   </div>

   <div className="scheme-flex">
   <h4>Livestock Insurance Schemes</h4>
    <p>Objective: To safeguard farmers' livestock against diseases, theft, or accidental loss</p>
    <p>Features: Offers insurance coverage for livestock, with compensation provided if animals are lost or harmed. Coverage may include specific animals like cattle, sheep, or poultry. The scheme might also offer veterinary services and health check-ups as part of the insurance plan.</p>
   </div>

<div className="scheme-flex">
<h4>Agricultural Disaster Relief Schemes:</h4>
    <p>Objective: To provide immediate support to farmers affected by natural disasters such as floods, droughts, or hurricanes</p>
    <p>Features: Offers financial aid or grants to farmers in disaster-stricken areas. This support can include cash assistance, seeds, fertilizers, or other agricultural inputs to help farmers recover from disasters.</p>
</div>

    <div className="scheme-flex">
    <h4>Pension and Retirement Schemes for Farmers</h4>
    <p>Objective: To ensure financial security for farmers in retirement.</p>
    <p>Features: Offers pension plans or retirement benefits to farmers, often based on years of service or contributions made to the scheme. These schemes aim to provide a steady income source for farmers during retirement.</p>
    </div>

    <div className="scheme-flex">
    <h4>Agricultural Research and Development Grants:</h4>
    <p>Objective: To support innovation and advancement in agricultural practices</p>
    <p>Features: Offers grants or financial support for farmers and agricultural researchers to invest in new technologies, research, or innovative farming methods. These schemes encourage the adoption of modern agricultural practices</p>
    </div>

   </div>
   </div>
   <Footer />
   </>
  )
}

export default Scheme;
