import React from 'react';
import Container from './Container';
import vector1 from '../assets/vector1.png'

const CountCard = ({data}) => {
    console.log(data);
    const inProgressData = data.filter(elm => elm.status == 'In-Progress')
    const resolvedData = data.filter(elm => elm.status == 'Resolved')
    return (
        <Container>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-16 px-3 md:px-0'>
                <div className='bg-gradient-to-br w-full from-[#632EE3] to-[#9F62F2] flex justify-between items-center rounded-lg'>
                    <img className='w-28 xl:w-fit' src={vector1} alt="" />
                    <div>
                        <h1 className='md:text-4xl font-bold text-white mb-5 text-nowrap'>In Progress</h1>
                        <h1 className='md:text-4xl font-bold text-white text-center'>{inProgressData.length}</h1>
                    </div>
                    <img className='scale-x-[-1] w-28 xl:w-fit' src={vector1} alt="" />
                </div>

                <div className='bg-gradient-to-br from-[#54CF68] to-[#00827A] flex justify-between items-center rounded-lg'>
                    <img className='w-28 xl:w-fit' src={vector1} alt="" />
                    <div>
                        <h1 className='md:text-4xl font-bold text-white mb-5'>Resolved</h1>
                        <h1 className='md:text-4xl font-bold text-white text-center'>{resolvedData.length}</h1>
                    </div>
                    <img className='scale-x-[-1] w-28 xl:w-fit' src={vector1} alt="" />
                </div>
            </div>
        </Container>
    );
};

export default CountCard;