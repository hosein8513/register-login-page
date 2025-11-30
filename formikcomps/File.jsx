import { Field, ErrorMessage } from 'formik';
import Personalerror from '../src/Personalerror';
import { useRef } from 'react';

const File = ({ formik, label, name }) => {
    const fileinput = useRef(null)

    const handleclick = () => {
        fileinput.current.click()
    }
    return (
        <div className="flex flex-col w-full mb-3 gap-3">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="text" className='w-full rounded-lg border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition border-gray-200'
                value={formik.values[name] ? formik.values[name].name : ''} onChange={() => null}

            />

            <button type='button' onClick={handleclick} className='w-[120px] h-10 rounded-lg text-white font-semibold bg-indigo-500'>انتخاب فایل</button>
            <input
                id={name}
                type="file"
                ref={fileinput}
                onChange={(e) => formik.setFieldValue(name, e.target.files[0])}
                className="hidden"
            />

            <ErrorMessage name={name} component={Personalerror} />
        </div>
    );
};

export default File;
