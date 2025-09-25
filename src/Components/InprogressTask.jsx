import React from 'react';

const InprogressTask = ({data}) => {

    const inProgressData = data.filter(el => el.status == 'In-Progress')
    return (
        <div>
            
            
                {
                    inProgressData.length == 0 ? <p>Select a ticket to add to Task Status</p>:
                    inProgressData.map(el => (
                        
                        <div>
                            {
                               <div className='p-4 rounded-lg shadow-md'>
                            <h1 className='text-2xl font-semibold'>{el.title}</h1>
                            <button className='w-full bg-green-600 font-semibold py-2 text-white my-2 rounded-lg mt-5'>Complete</button>
                            </div>
                            }
                            
                        </div>
                    ))
                }
            
        </div>
    );
};

export default InprogressTask;