import React from 'react'

function CurrProjects() {
  return (
    <div style = {{border : '1px solid black', textAlign : 'left', color:'black',marginRight: '400px',marginLeft:'250px'}}>
        <h2 style = {{fontWeight : 'bold'}}>Current Projects</h2>
        <ul>
            <li>Advanced Threat Protection (Wipro Security Operations)</li>
            <li>Legacy Mainframe Optimization (Financial Services Client)</li>
            <li>AI/ML for Privacy Maintenance (Industrial Client)</li>
            <li>Data Privacy Compliance Audit</li>
        </ul>
    </div>
  )
}

export default CurrProjects