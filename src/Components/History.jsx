import React from 'react';
import InprogressTask from './InprogressTask';
import Resolved from './Resolved';

const History = ({data,setData}) => {

    return (
        <div>
            <div className='mb-5'>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Task Status</h2>
                <InprogressTask data={data} setData={setData}></InprogressTask>
            </div>

            <div>
                <h2 className='text-2xl font-bold text-gray-700 mb-3'>Resolved Task</h2>
                <Resolved data={data}></Resolved>
            </div>
        </div>
    );
};

export default History;