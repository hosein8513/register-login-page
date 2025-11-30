import { Field, ErrorMessage } from 'formik';
import Personalerror from '../src/Personalerror';
import { useEffect, useState } from 'react';
import moment from 'moment-jalaali'
const Day = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
const month = [
    { id: 1, value: "فروردین" },
    { id: 2, value: "اردیبهشت" },
    { id: 3, value: "خرداد" },
    { id: 4, value: "تیر" },
    { id: 5, value: "مرداد" },
    { id: 6, value: "شهریور" },
    { id: 7, value: "مهر" },
    { id: 8, value: "آبان" },
    { id: 9, value: "آذر" },
    { id: 10, value: "دی" },
    { id: 11, value: "بهمن" },
    { id: 12, value: "اسفند" }
]
const Date = ({ formik,label, name }) => {
    const [day, setday] = useState()
    const [mounth, setmounth] = useState()
    const [year, setyear] = useState()
    const [years, setyears] = useState([])
    const [show, setshow] = useState(false)

    const handleshow = () => {
        for (let index = parseInt(year) - 100; index <= parseInt(year); index++) {
            setyears((old) => {
                return [...old, index]
            })
        }
        setshow(true)
    }
    const handleremove = () => {
        setshow(false)
        formik.setValues({
            ...formik.values,
            [name]:`${day}/${mounth}/${year}`
        })
    }

    useEffect(() => {
        let now = moment()
        setday(now.jDate())
        setmounth(now.jMonth() + 1)
        setyear(now.jYear())

    }, [])
    return (
        <div className="flex flex-col w-full mb-3">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>

            <Field name={name} className="w-full rounded-lg border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition border-gray-200" placeholder={label} type="text" readOnly onClick={handleshow}
            />
            {show ?
                <div className='flex justify-center items-center gap-4 p-4'>
                    <div>
                        <select className='border p-2 rounded-lg' value={day} onChange={(e)=>setday(e.target.value)}>
                            {Day.map((d) => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <select className='border p-2 rounded-lg' value={mounth} onChange={(e)=>setmounth(parseInt(e.target.value))}>
                            {month.map((m) => (
                                <option key={m.id} value={m.id}>{m.value}</option>
                            ))}                        </select>
                    </div>
                    <div>
                        <select className='border p-2 rounded-lg' value={year} onChange={(e)=>setyear(e.target.value)}>
                            {years.map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}                        </select>
                    </div>
                    <button className='w-[60px] h-[30px] rounded-lg bg-green-500 text-white font-semibold' onClick={handleremove}>تایید</button>
                </div>
                : null
            }

            <ErrorMessage name={name} component={Personalerror} />
        </div>
    );
};

export default Date;
