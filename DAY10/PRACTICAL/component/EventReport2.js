import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from './NavClient'
import NavClient from './NavClient';
function EventReport2() {

    const [event, setEvent] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:1004/event/fetch")
            .then((res) => {
                console.log(res.data);
                setEvent(res.data);
            })
            .catch((error) => {
                console.log(error);
                alert("SOMETHING WENT WRONG ON FETCHING DATA");
            });
    }, []);

    return (
        <div className="container mt-5">
          <NavClient/>
            <h2 className="text-center text-secondary mb-4">
                AVAILABLE EVENTS
            </h2>

            {
                event.length > 0 ?

                <div className="row">

                    {
                        event.map((element, index) => {

                            return (

                                <div className="col-md-4 mb-4" key={element.eventid || index}>

                                    <div className="card h-100 shadow">

                                        <img
                                            src={element.imgurl}
                                            className="card-img-top"
                                            alt={element.eventnm}
                                            style={{
                                                height: "200px",
                                                objectFit: "cover"
                                            }}
                                        />

                                        <div className="card-body">

                                            <h5 className="card-title text-primary">
                                                {element.eventnm}
                                            </h5>

                                            <p className="card-text">
                                                <b>Event ID:</b> {element.eventid}
                                                <br />

                                                <b>Date:</b> {element.eventdt}
                                                <br />

                                                <b>Time:</b> {element.eventtm}
                                                <br />

                                                <b>Category:</b> {element.category}
                                                <br />

                                                <b>Venue:</b> {element.venue}
                                                <br />

                                                <b>Price:</b> ₹{element.price}
                                            </p>

                                            <button className="btn btn-outline-primary">
                                                VIEW DETAILS
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            );

                        })
                    }

                </div>

                :

                <h2 className="text-center text-danger">
                    NO DATA FOUND
                </h2>
            }

        </div>
    );
}

export default EventReport2;