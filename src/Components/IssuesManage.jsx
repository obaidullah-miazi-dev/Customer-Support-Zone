import React, { use, useState } from 'react';
import CountCard from './CountCard';
import TicketsCards from './TicketsCards';
import Container from './Container';
import History from './History';

const IssuesManage = ({ fetchPromise }) => {
    const initialData = use(fetchPromise)
    const [data, setData] = useState(initialData)
    console.log(data);
    return (
        <Container>
            <CountCard data={data}></CountCard>
            
            <Container>
                <div className='md:grid grid-cols-8 gap-8 mt-12 px-2 md:px-0 mb-8'>

                <div className='col-span-6'>
                    <h1 className='text-2xl font-bold mb-5'>Customer Tickets</h1>
                    <div className='md:grid grid-cols-2 gap-6'>
                        {
                            data.filter(issue =>  issue.status == 'Open' || issue.status == 'In-Progress')
                                .map((issue,ind) => (<TicketsCards key={ind} issue={issue} data={data} setData={setData}></TicketsCards>))
                                
                            } 
                        
                    </div>
                </div>

                
                <div className='col-span-2 p-3'>
                <History data={data} setData={setData}></History>

                </div>


                </div>
            </Container>
          
        </Container>
    );
};

export default IssuesManage;