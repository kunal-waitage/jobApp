import './index.css';
import { Link } from 'react-router-dom';
import { FaStar, FaLocationDot, FaSuitcase } from "react-icons/fa6";

const DisplayAllJobs = ({ jobsItem }) => {

    return (
        <Link className='Link' to={`/jobs/${jobsItem.id}`}>
            <li style={{ listStyle: "none" }} className="mainJobList shadow-lg m-3 p-3">
                <div className='d-flex p-3'>
                    <img src={jobsItem.company_logo_url} width={"75px"}></img>
                    <div className='ml-4'>
                        <h3 >{jobsItem.title}</h3>
                        <h3><FaStar className='text-warning mb-2' /> {jobsItem.rating}</h3>
                    </div>
                </div>
                <div className="subMianDiv ml-3 mt-3">
                    <div className="d-flex justify-content-between"><div className='d-flex'>
                        <h5><FaLocationDot className='mb-2' /> {jobsItem.location}</h5>
                        <h5 className='ml-3'><FaSuitcase className='mb-2' /> {jobsItem.employment_type}</h5>
                    </div>
                        <div>
                            <h5 className='package'>{jobsItem.package_per_annum}</h5>
                        </div>
                    </div>
                </div>
                <hr className='bg-warning' />
                <h5>Descreption</h5>
                <p>{jobsItem.job_description}</p>
            </li>
        </Link>


    )
}

export default DisplayAllJobs;