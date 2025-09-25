import React from 'react';

const History = () => {
    return (
        <div>
            <div className='mb-5'>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Task Status</h2>
                <p>Select a ticket to add to Task Status</p>
                {/* <div className='p-4 rounded-lg shadow-md'>
                    
                </div> */}
            </div>

            <div>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Resolved Task</h2>
                    <p>No resolved tasks yet.</p>
                {/* <div className='p-4 rounded-lg shadow-md'>
                </div> */}
            </div>
        </div>
    );
};

export default History;