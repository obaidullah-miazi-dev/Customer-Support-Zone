import React from 'react';
import { toast, ToastContainer } from 'react-toastify';

const InprogressTask = ({ data, setData }) => {

    const inProgressData = data.filter(el => el.status == 'In-Progress')
    const handleCompleteBtn = (user) => {
        const currentData = data.find(el => el.id == user.id)
        const resData = data.filter(el => el.id !== user.id)
        if (currentData.status == 'In-Progress') {
            currentData.status = 'Resolved'
        }
        setData([currentData, ...resData])
        toast.success('Issue Solved')

    }
    return (
        <div>


            {
                inProgressData.length == 0 ? <p>Select a ticket to add to Task Status</p> :
                    inProgressData.map(el => (

                        <div>
                            {
                                <div className='p-4 rounded-lg shadow-md'>
                                    <h1 className='text-2xl font-semibold'>{el.title}</h1>
                                    <button className='w-full bg-green-600 font-semibold py-2 text-white my-2 rounded-lg mt-5 cursor-pointer' onClick={() => handleCompleteBtn(el)}>Complete</button>
                                </div>
                            }
                        </div>
                    ))
            }

            <ToastContainer></ToastContainer>
        </div>
    );
};

export default InprogressTask;