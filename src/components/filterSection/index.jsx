import { useEffect, useState } from 'react';
import './index.css';
import Cookies from 'js-cookie';

const empArray = [
    {
        id: "FULLTIME",
        title: "Fulltime"
    },
    {
        id: "PARTTIME",
        title: "Part Time"
    },
    {
        id: "INTERNSHIP",
        title: "Internship"
    },
    {
        id: "FREELANCE",
        title: "Freelance"
    }
]

const sallaryArray = [
    {
        id: 1000000,
        title: "10 LPA and above"
    },
    {
        id: 2000000,
        title: "20 LPA and above"
    },
    {
        id: 3000000,
        title: "30 LPA and above"
    },
    {
        id: 4000000,
        title: "40 LPA and above"
    },
]

const FilterSection = ({ onChangeEmpType, sallaryRange }) => {

    const [allvalues, setvaluse] = useState({
        userProfile: {}
    })
    useEffect(() => {
        const fetchProfile = async () => {
            const api = "https://apis.ccbp.in/profile";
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
                // console.log(data);
                if (response.ok) {
                    setvaluse({ ...allvalues, userProfile: data.profile_details });
                }
            } catch (error) {
                console.log(error);
            }
        }

        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const displayProfile = () => (
        <div className="userprofile shadow-lg mt-3">

            <img src={allvalues.userProfile.profile_image_url} />
            <br />
            <br />
            <h3>{allvalues.userProfile.name}</h3>
            <p>{allvalues.userProfile.short_bio}</p>


        </div>
    )

    const displayEmpList = () => {

        const changeEmp = (e) => {
            onChangeEmpType(e.target.checked, e.target.value);
        };

        return (
            <ul className='mt-3 ml-3' >
                {
                    empArray.map(each => (
                        <li style={{ listStyle: "none" }} key={each.id}>
                            <input onChange={changeEmp} id={each.id} value={each.id} type="checkbox" />
                            <label className='ml-3' htmlFor={each.id}>{each.title}</label>
                        </li>
                    ))
                }
            </ul >
        )

    }

    const displaySallaryRange = () => {

        const setSallaryRange = (e) => {
            sallaryRange(e.target.value);
        }

        return (

            <ul className='mt-3 ml-3'>
                {
                    sallaryArray.map(each => (
                        <li style={{ listStyle: "none" }} key={each.id}>
                            <input onChange={setSallaryRange} name="sallary" id={each.id} value={each.id} type="radio" />
                            <label className='ml-3' htmlFor={each.id}>{each.title}</label>
                        </li>
                    ))
                }
            </ul>
        )
    }

    return (
        <div>
            {displayProfile()}
            <br />
            <h5 className='ml-1'>Employment Type</h5>
            {displayEmpList()}
            <hr className='bg-warning' />
            <h5 className='ml-1'>Sallary Range</h5>
            {displaySallaryRange()}
        </div>
    )
}

export default FilterSection;