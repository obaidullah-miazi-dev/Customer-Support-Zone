import React, { use, useState } from 'react';
import CountCard from './CountCard';
import TicketsCards from './TicketsCards';
import Container from './Container';

const IssuesManage = ({ fetchPromise }) => {
    const initialData = use(fetchPromise)
    const [data, setData] = useState(initialData)
    console.log(data);
    return (
        <Container>
            <CountCard></CountCard>
            
            <Container>
                <div className='grid grid-cols-8 gap-8 mt-12'>

                <div className='col-span-6'>
                    <div className='grid grid-cols-2 gap-8'>
                        {
                            data.map((issue,ind) => <TicketsCards key={ind} issue={issue} data={data} setData={setData}></TicketsCards>)
                        }
                    </div>
                </div>




                </div>
            </Container>
          
        </Container>
    );
};

export default IssuesManage;