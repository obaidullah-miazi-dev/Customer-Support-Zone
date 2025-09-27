1. What is JSX, and why is it used?  
Ans: JSX means javascript xml and its look like html code inside javascript.
and we use jsx because its makes code shorter, easier and readable.

2. What is the difference between State and Props?  
Ans: 1.State is data that belong inside component and the component can change it.
2.Props is data that a parents send to child components and the child cannot change it just can read.


3. What is the useState hook, and how does it work?  
Ans: useState is a  react hook that lets you add state in a function component. 
and here an example :  
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}  
count : current state value  
setCount : function to update value  
useState(0) : initial value = 0


4. How can you share state between components in React?  
Ans: Lift state up -create a state in the parent component and pass it to the child component using props. 


5. How is event handling done in React?  
Ans:  we can handle event like (click event) in react using onClick its camaleCase and in html we use normal onclick. 
and here is an example of click hanling :  

function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
} 
