
import React, {useEffect,useState} from "react";

function CustomerRewards() {
    const[data,setData] = useState({});
    const[loading,setLoading] = useState(true);

    // API call to fetch the custom rewards data

    useEffect(()=>{
        setTimeout(() => {
            const tranactions = [
                { customer : "Ammy", 
                    data: [
                    {amount: 120, month: "Jan" },
                    {amount: 75, month: "Feb" },
                    {amount: 500, month: "Mar" }
                ]
                 },
                { customer : "Tom", 
                    data: [
                    {amount: 50, month: "Jan" },        
                    {amount: 200, month: "Feb" },
                    {amount: 300, month: "Mar" }
                ]
            },
            {
                    customer : "Jerry", 
                    data: [
                    {amount: 60, month: "Jan" },        
                    {amount: 100, month: "Feb" },
                    {amount: 150, month: "Mar" }
                ]
            }

            ]
            let rewardsData = {};
            tranactions.forEach((transaction) => {
                rewardsData[transaction.customer] ={Jan: 0, Feb: 0, Mar: 0};
                transaction.data.forEach((rdata) => {
                    let points = 0;
                    rdata.amount > 100 ? points = (rdata.amount - 100) * 2 + 50 : rdata.amount > 50 ? points = rdata.amount - 50 : points = 0;
                    rewardsData[transaction.customer][rdata.month] += points;
                });
            });


            setData(rewardsData);
            setLoading(false);
        }, 1000);

    },[]);
    return (
        <div className="container">
            <h2 className="header-title">Customer Reward Points</h2>
            <table>
                <thead>
                    <tr> 
                        <th>Customer</th>
                        <th>January</th>
                        <th>February</th> 
                        <th>March</th>
                        <th>Total Points</th>
                    </tr>
                </thead>  
                <tbody>                       
            {Object.entries(data).map(([customer, months]) => {
                const totalPoints = Object.values(months).reduce((acc, points) => acc + points, 0);
            
            return (
                <tr key={customer}>
                    <td>{customer}</td>
                    <td>{months.Jan}</td>
                    <td>{months.Feb}</td>
                    <td>{months.Mar}</td>
                    <td>{totalPoints}</td>
                </tr>
            )
        })}
        </tbody>
    </table>
                </div>

            );
       
    
}
export default CustomerRewards;