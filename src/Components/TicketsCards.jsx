
import Container from './Container';

const TicketsCards = ({ data, issue }) => {


    return (
        <Container>



            <div className='col-span-6 bg-white shadow-md hover:shadow-xl cursor-pointer duration-500 rounded-lg p-5 space-y-3'>
                <div className='flex justify-between'>
                    <h3 className='text-xl font-bold'>{issue.title}</h3>
                    <p className={`font-semibold ${issue.status == 'Open' ? 'text-green-500 bg-green-100' : 'text-yellow-500 bg-yellow-100'} py-1 px-3 rounded-full`}>Open</p>
                </div>
                <p className='text-gray-600'>{issue.description}</p>
                <div className='flex justify-between items-center'>
                    <div className='flex gap-2'>
                        <p className='text-gray-500 font-semibold'>#{issue.id}</p>
                        <p className={`font-semibold ${issue.priority == 'High' ? 'text-red-500' : issue.priority == 'Medium' ? 'text-yellow-500' : 'text-green-500'}`}>{issue.priority}</p>
                    </div>

                    <div className='flex gap-2'>
                        <p className='font-semibold text-gray-500'>{issue.customer}</p>
                        <p className='text-gray-500'>{issue.createdtime}</p>
                    </div>
                </div>
            </div>




        </Container>
    );
};

export default TicketsCards;