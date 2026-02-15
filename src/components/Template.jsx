import './Template.css'

const Template = () => {
  // const templates=[T01,T02,T03,T04,T05,T06]
  return (
    <div  className="template-selector">
     <h2>Select the template</h2>
     {/* <div  className="template-grid">
      {templates.map((tem,index)=>(

       <img src={tem} 
       alt={`Template ${index + 1}`}
        key={index}
       className='template-image'
       />
      ))}

     </div> */}



    </div>
  )
}

export default Template