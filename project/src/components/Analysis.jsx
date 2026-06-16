import { useEffect, useState } from "react";
import Navbar from "./Navbar";

function Analysis(){
    const [category, setcategory] = useState("");
    const [title, settitle] = useState("");
    const [expense, setexpense] = useState("");

    const [data, setdata] =useState(()=>{
        const savedata = localStorage.getItem("expenses");
        return savedata ? JSON.parse(savedata) : []; 
    })

    const [filterdata, setfilterdata] = useState(data)


    function addvalue(){
        const newexpense ={
            category,
            title,
            expense : Number(expense)
        };
        const updatedata = [...data, newexpense];
        setdata(updatedata);
        setfilterdata(updatedata);
        setcategory("");
        settitle("");
        setexpense("")
    }

    useEffect(()=>{
        localStorage.setItem("expenses", JSON.stringify(data))
    },[data]);

    function fooddata(){
        const foodfilter= data.filter((item) => item.category.toLowerCase() ==="food");
        setfilterdata(foodfilter);
    }

    function traveldata(){
        const travelfilter= data.filter((item) => item.category.toLowerCase() ==="travel");
        setfilterdata(travelfilter);

    }
    function othersdata(){
        const otherfilter= data.filter((item) => item.category.toLowerCase() !=="travel" && item.category.toLowerCase() !== "food");
        setfilterdata(otherfilter);

    }
    function alldata(){
        setfilterdata(data)
    }
    function deletedata(index){
        const updatedata = data.filter(
            (_, i) => i !== index
        )
        setdata(updatedata);
        setfilterdata(updatedata);
    }







    return(
        <>
        <Navbar></Navbar>
        <div className="analysisbase">
            <h1>Analysis Tracker</h1>
            <div className="input">
                <input type="text" value={category} onChange={(e) => setcategory( e.target.value)} placeholder="Enter Category"/>
                <input type="text" value={title} onChange={(e) => settitle(e.target.value)} placeholder="Enter Title"/>
                <input type="number" value={expense}  onChange={(e) => setexpense(e.target.value)} placeholder="Enter Expense"/>

                <button onClick={addvalue}> Add Expense</button>
            </div>
            <div className="btndata">
                <button onClick={alldata}>All expense</button>
                <button onClick={fooddata}>food</button>
                <button onClick={traveldata}>Travel</button>
                <button onClick={othersdata}>Others</button>

            </div>

            <div className="heading">
                <h2>Catagory</h2>
                <h2>Title</h2>
                <h2>Expense</h2>
                <h2>Action</h2>
            </div>
                {filterdata.map((item, index) =>( 
                <div className="body" key={index}>

                    <p>{item.category}</p>
                   <p>{item.title}</p>
                   <p>{item.expense}</p>
                   <button className="delete-btn" onClick={() => deletedata(index)}>Delete</button>
                </div>
                

                ))
            }
            <div className="total">
                <h1>total : {filterdata.reduce((sum, item) => sum + Number(item.expense), 0)}</h1>
            </div>

            </div>
            </>
    );
}

export default Analysis;