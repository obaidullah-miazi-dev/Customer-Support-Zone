import { toast, ToastContainer } from "react-toastify";

const TicketsCards = ({ data,setData, issue }) => {

    const handleClick = () =>{
        console.log('clicked')
        const currentData = data.find(element => element.id == issue.id)
        if(currentData.status == 'Open'){
            currentData.status = 'In-Progress'
        }


        const resData = data.filter(elm => elm.id !== issue.id)

        setData([currentData, ...resData])
        toast('In Progress...')
    }

    return (




        <div onClick={handleClick} className='h-full bg-white mb-5 md:mb-0 shadow-md hover:shadow-xl cursor-pointer duration-500 rounded-lg p-5 space-y-3'>
            <div className='flex justify-between'>
                <h3 className='md:text-xl font-bold'>{issue.title}</h3>
                <p className={`md:font-semibold ${issue.status == 'Open' ? 'text-green-500 bg-green-100' : 'text-yellow-500 bg-yellow-100'} py-1 px-3 rounded-full`}>{issue.status}</p>
            </div>
            <p className='text-gray-600'>{issue.description}</p>
            <div className='md:flex justify-between items-center space-y-2 md:space-y-0'>
                <div className='flex gap-2'>
                    <p className='text-gray-500 font-semibold'>#{issue.id}</p>
                    <p className={`font-semibold ${issue.priority == 'High' ? 'text-red-500' : issue.priority == 'Medium' ? 'text-yellow-500' : 'text-green-500'}`}>{issue.priority}</p>
                </div>

                <div className='flex gap-2'>
                    <p className='font-semibold text-gray-500'>{issue.customer}</p>
                    <p className='text-gray-500'>{issue.createdtime}</p>
                </div>
                <ToastContainer></ToastContainer>
            </div>
        </div>





    );
};

export default TicketsCards;