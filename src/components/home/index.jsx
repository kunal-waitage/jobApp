import './index.css';
import Header from '../header';
import jobImg from '../../assets/undraw_job_hunt.svg'
// import from '../../assets/undraw_job_hunt.svg';
import { Link } from 'react-router-dom';
const Home = () => {

    return (
        <>
            <Header />
            <br />
            <br />
            <br />

            <div className='homePage'>
                <div className='div'>
                    <h1 className='h1'>Find The Job That Fits Your Life</h1>
                    <br />
                    <p>millions of people are searching for jobs, salary information, company reviews. Find the job that fits your abilities and potential</p>
                    <br />
                    <Link className='btn btn-primary' to="/jobs">Find Jobs</Link >
                </div>
                <div>
                    <img className='svg' src={jobImg} />
                </div>

            </div>

        </>
    )
}

export default Home;