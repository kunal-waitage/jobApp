import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import './index.css';
import DisplayAllJobse from '../displayAllJobs';
import FilterSection from '../filterSection';
import Header from '../header';
import { IoIosSearch } from "react-icons/io";

const Jobs = () => {

    const [allvalues, setvaluse] = useState({
        jobsArr: [],
        userIn: "",
        sallary: "",
        emp: []
    });


    useEffect(() => {
        const fetchJobs = async () => {
            const { userIn, sallary, emp } = allvalues;
            const api = `https://apis.ccbp.in/jobs?employment_type=${emp}&minimum_package=${sallary}&search=${userIn}`;
            const token = Cookies.get("myToken");
            const options = {
                method: "Get",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            try {
                const response = await fetch(api, options);
                const data = await response.json();
                console.log(data);
                if (response.ok) {
                    setvaluse({ ...allvalues, jobsArr: data.jobs });
                }
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchJobs();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allvalues.userIn, allvalues.emp, allvalues.sallary]);

    const onUpdateUserIn = (e) => {
        if (e.key === "Enter") {
            setvaluse({ ...allvalues, userIn: e.target.value });
        }
    }

    const onChangeEmpType = (isChecked, value) => {
        // console.log(isChecked, value)
        if (isChecked) {
            setvaluse({ ...allvalues, emp: [...allvalues.emp, value] })
        }
        else {
            setvaluse({ ...allvalues, emp: allvalues.emp.filter(e => (e !== value)) })
        }
    }

    const sallaryRange = (setRange) => {
        setvaluse({ ...allvalues, sallary: setRange });
    }

    return (
        <>
            <Header />
            <br />
            <div className="d-flex justify-content-center mb-5">
                <input onKeyUp={onUpdateUserIn} type='search' className='form-control border-primary w-50' placeholder='Enter Your Domain' ></input>

            </div >

            <div className="container">
                <div className="row">
                    <div className="col-4 p-3  filterSec">
                        <FilterSection onChangeEmpType={onChangeEmpType} sallaryRange={sallaryRange} />
                    </div>
                    <ul className="col-8 p-3 ">
                        {
                            allvalues.jobsArr.map(each => <DisplayAllJobse key={each.id} jobsItem={each} />)
                        }
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Jobs;