import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";
import { useEffect, useState } from "react";
import Header from "../header";
import { FaStar, FaLocationDot, FaSuitcase } from "react-icons/fa6";

const JobsItemDetails = () => {
    const { id } = useParams();
    const token = Cookies.get("myToken");

    const [allvalues, setvalues] = useState({
        jobDetails: {},
        similarJob: [],
        skills: [],
        lifeAtCompany: {}
    });

    useEffect(() => {
        const fetchJobInDetail = async () => {
            const api = `https://apis.ccbp.in/jobs/${id}`;
            const options = {
                method: "Get",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            try {
                const response = await fetch(api, options);
                const data = await response.json();
                // console.log(data);
                if (response.ok) {
                    setvalues({
                        ...allvalues,
                        jobDetails: data.job_details,
                        similarJob: data.similar_jobs,
                        skills: data.job_details.skills,
                        lifeAtCompany: data.job_details.life_at_company
                    });
                }
            } catch (error) {
                console.log(error);
            }
        };
        fetchJobInDetail();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // useEffect(() => {
    //     console.log(allvalues.jobDetails, allvalues.similarJob);
    // }, [allvalues]);

    const { jobDetails, similarJob, skills, lifeAtCompany } = allvalues;

    return (
        <>
            <Header />

            <div className="jobDetails">
                <div className="largeJobCard shadow-lg">
                    <div className="d-flex ">
                        <img src={jobDetails.company_logo_url} width={"75px"}></img>
                        <div className="ml-4">
                            <h3>{jobDetails.title}</h3>
                            <h3>
                                <FaStar className="text-warning mb-2" /> {jobDetails.rating}
                            </h3>
                        </div>
                    </div>
                    <div className="subMianDiv mt-3">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex mb-2">
                                <h5>
                                    <FaLocationDot /> {jobDetails.location}
                                </h5>
                                <h5 className="ml-3">
                                    <FaSuitcase /> {jobDetails.employment_type}
                                </h5>
                            </div>
                            <div className="mr-3">
                                <h5 className="package">{jobDetails.package_per_annum}</h5>
                            </div>
                        </div>
                    </div>
                    <hr className='bg-warning mb-4' />
                    <div className=" mb-3">
                        <h5 className="mb-3">Descreption</h5>
                        <p>{jobDetails.job_description}</p>
                        <h5 className="mt-4">Skils</h5>
                        <ul className="skillList">
                            {
                                skills.map((each, index) => (
                                    <li key={index} className="skils">

                                        <img src={each.image_url} width={"35px"} height={"45px"} />
                                        <p className="skillname">{each.name}</p>

                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div>
                        <h5>Life at Company</h5>
                        <div className="d-flex justify-content-between">
                            <p style={{ width: "650px" }}>{lifeAtCompany.description}</p>
                            <img src={lifeAtCompany.image_url} className="workplaceImg" />
                        </div>
                    </div>
                </div>
                <br />
                <h3>simillar Jobs</h3>
                <br />
                <ul className="simillarCardsList ">
                    {
                        similarJob.map(each => (
                            <li key={each.id} className="shadow-lg simillarCard">
                                <div className="d-flex ">
                                    <img src={each.company_logo_url} width={"55px"} height={"75px"}></img>
                                    <div className="ml-3">
                                        <h4>{each.title}</h4>
                                        <h3>
                                            <FaStar className="text-warning mb-2" /> {each.rating}
                                        </h3>
                                    </div>
                                </div>
                                <br />
                                <h4>Description</h4>
                                <p>{each.job_description}</p>
                                <br />
                                <div className="d-flex">
                                    <p ><FaLocationDot className="mr-2" />{each.location}</p>
                                    <p className="ml-3"><FaSuitcase className="mr-2" />{each.employment_type}</p>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div >
        </>
    );
};

export default JobsItemDetails;