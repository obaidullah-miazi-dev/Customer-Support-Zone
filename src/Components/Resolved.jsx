import React from 'react';

const Resolved = ({data}) => {
    const resolvedData = data.filter(el => el.status == 'Resolved')
    
    return (
        <div>
           {
            resolvedData.length == 0 ? <p>No resolved tasks yet.</p>:
            resolvedData.map(resolved => (
                <div >
                    <h2 className='bg-sky-100 p-5 mt-2 rounded-lg text-xl font-semibold'>{resolved.title}</h2>
                </div>
            ))
           } 
        </div>
    );
};

export default Resolved;