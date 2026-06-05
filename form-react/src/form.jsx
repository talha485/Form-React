import {useState} from 'react';
function Form(){
    const [name, setName]=useState('');
    const [quantity,setQuantity]=useState('1');
    const [comments,setComments]=useState('');
    const [payment,setPayment]=useState('');

    function handleNameChange(e){
        setName(e.target.value);
    }
    function handleQuantityChange(e){
        setQuantity(e.target.value);
    }
    function handleCommentsChange(e){
        setComments(e.target.value);
    }
    function handlePaymentChange(e){
        setPayment(e.target.value);
    }

    return(<div>
                <input value={name} onChange={handleNameChange}></input>
                <p>Name: {name}</p>

                <input value={quantity} onChange={handleQuantityChange} type="number"></input>
                <p>Quantity: {quantity}</p>

                <input value={comments} onChange={handleCommentsChange} type="textarea" placeholder="Enter your comments"></input>
                <p>Comments: {comments}</p>

                <select value={payment} onChange={handlePaymentChange}>
                    <option value="">Select an option</option>
                    <option value="Visa">Visa</option>
                    <option value="Master Card">Master Card</option>
                    <option value="Apple Card">Apple Card</option>
                </select>
                <p>Payment: {payment}</p>
        </div>
    )





}
export default Form;