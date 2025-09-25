import React from 'react';
import InprogressTask from './InprogressTask';

const History = ({data}) => {

    return (
        <div>
            <div className='mb-5'>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Task Status</h2>
                <InprogressTask data={data}></InprogressTask>
            </div>

            <div>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Resolved Task</h2>
                    {/* <p>No resolved tasks yet.</p>
                <div className='p-4 rounded-lg shadow-md'>
                </div> */}
            </div>
        </div>
    );
};

export default History;