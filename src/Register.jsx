import { ErrorMessage, FastField, Field, Form, Formik } from 'formik';
import React from 'react';
import * as Yup from "yup"
import Personalerror from './Personalerror';
import Formikcontrol from '../formikcomps/Formikcontrol';

const Register = () => {
    const initialValue = {
        email: '',
        password: ''
    }
    const onSubmit = (value) => {
        console.log(value);

    }
    const validationSchema = Yup.object({
        email: Yup.string().required("نوشتن ایمیل اجباری است").email("لطفا یک ایمیل مجاز وارد کنید"),
        password: Yup.string().required("نوشتن رمز عبور اجباری است").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
            , "رمز عبور باید حدقل یک حرف بزرگ،یک حرف کوچک لاتین،یک عددویک کاراکتر داشته باشد وحداقل 8حرف باشد")

    })
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-indigo-200 p-6" dir="rtl">
            <Formik
                onSubmit={onSubmit}
                validationSchema={validationSchema}
                initialValues={initialValue}
                validateOnBlur={true}
                validateOnChange={true}
            >
                {formik => (
                    <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-1">خوش آمدید</h2>
                        <p className="text-sm text-gray-500 mb-6">با حساب خود وارد شوید</p>

                        <Form className="space-y-4 w-full">
                            <Formikcontrol
                                formik={formik}
                                name="email"
                                type="email"
                                control="input"
                                label="ایمیل"
                               
                            />

                            <Formikcontrol
                                formik={formik}
                                name="password"
                                type="password"
                                control="input"
                                 label="رمز عبور"
                            />

                            <div className="flex items-center justify-between">
                                <a href="#" className="text-sm text-indigo-600 hover:underline">رمز عبور را فراموش کرده‌اید؟</a>
                            </div>

                            <div>
                                <button type="submit" className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition">
                                    ورود
                                </button>
                            </div>

                            <div className="text-center pt-3">
                                <span className="text-sm text-gray-600">حساب کاربری ندارید؟</span>
                                <a href="#" className="ml-2 text-sm font-medium text-indigo-600 hover:underline">ثبت نام</a>
                            </div>
                        </Form>
                    </div>
                )}
            </Formik>
        </div>

    );
};

export default Register;