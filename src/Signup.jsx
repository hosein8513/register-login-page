import { Form, Formik } from 'formik';
import * as Yup from "yup"
import Formikcontrol from '../formikcomps/Formikcontrol';
import axios from 'axios';

const Signup = () => {
    const initialValue = {
        phone: '',
        password: '',
        c_password: '',
    }
    const onSubmit = (values,sub) => {
      axios.post('https://ecomadminapi.azhadev.ir/api/auth/register',values)
      .then(res=>{
        console.log(res);
        if(res.status == 200){
            alert("کاربر با موفقیت ثبت شد")
        }
        if(res.status !== 200){
            alert(`${res.data.phone||res.data.password||res.data.c_password} ${res.status}`)
        }
      }
      )
      setTimeout(() => {
        sub.setSubmitting(false)
      }, 2000);
    }
   
    const validationSchema = Yup.object({
       
        phone:Yup.string().required("نوشتن موبایل الزامی است").matches(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
        password: Yup.string().required("نوشتن رمز عبور اجباری است").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, "رمز عبور باید حدقل یک حرف بزرگ،یک حرف کوچک لاتین،یک عددویک کاراکتر داشته باشد وحداقل 8حرف باشد"),
        c_password: Yup.string().oneOf([Yup.ref('password'), ''], 'با رمز عبور مطابقت ندارد').required("لطفا این قسمت را پر کنید"),
       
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
                        <p className="text-sm text-gray-500 mb-6">یک حساب جدید بسازید</p>

                        <Form className="space-y-4 w-full">
                           
                           
                            
                          <Formikcontrol
                                    formik={formik}
                                    name="phone"
                                    type="text"
                                    control="input"
                                    label="موبایل"

                                />


                            <Formikcontrol
                                formik={formik}
                                name="password"
                                type="password"
                                control="input"
                                label="رمز عبور"
                            />
                            <Formikcontrol
                                formik={formik}
                                name="c_password"
                                type="password"
                                control="input"
                                label="تکرار رمز عبور"
                            />
                          



                            <div>
                                <button type="submit" className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition disabled:bg-indigo-600/40" disabled={formik.isSubmitting}>
                                   {formik.isSubmitting?("در حال پردازش ..."):(" ثبت نام")}
                                </button>
                            </div>

                            <div className="text-center pt-3">
                                <span className="text-sm text-gray-600">حساب کاربری دارید؟</span>
                                <a href="#" className="ml-2 text-sm font-medium text-indigo-600 hover:underline">ورود </a>
                            </div>
                        </Form>
                    </div>
                )}
            </Formik>
        </div>

    );
};

export default Signup;