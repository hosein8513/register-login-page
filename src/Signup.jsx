import { Form, Formik } from 'formik';
import * as Yup from "yup"
import Formikcontrol from '../formikcomps/Formikcontrol';

const Signup = () => {
    const initialValue = {
        email: '',
        password: '',
        username: '',
        name: '',
        lastname: '',
        mobile: '',
        confirmpassword: '',
        authmode: '',
        date:'',
        image:null
    }
    const onSubmit = (value) => {
        console.log(value);
        let formdata = FormData()
        formdata.append("username",values.username)
        formdata.append("password",values.username)
        formdata.append("mobile",values.username)
        formdata.append("image",values.username)
        alert("ok")
    }
    const authmode = [
        { id: "mobile", value: "موبایل" },
        { id: "email", value: "ایمیل" }
    ]
    const validationSchema = Yup.object({
        username: Yup.string().required("نوشتن نام کاربری الزامی است").matches(/^[A-Za-z!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]+$/, "نام کاربری باید شامل حروف کوچک و بزرگ لاتین و کاراکتر های خاص باشد"),
        email: Yup.string().when("authmode",(authmode,error)=>{
            if(authmode == "email")
                return error.required("نوشتن ایمیل اجباری است")
        }).email("لطفا یک ایمیل مجاز وارد کنید"),
        mobile:Yup.number().when("authmode",(auth,err)=>{
            if(auth=="mobile")
                return err.required("نوشتن موبایل الزامی است")
        }),
        password: Yup.string().required("نوشتن رمز عبور اجباری است").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, "رمز عبور باید حدقل یک حرف بزرگ،یک حرف کوچک لاتین،یک عددویک کاراکتر داشته باشد وحداقل 8حرف باشد"),
        confirmpassword: Yup.string().oneOf([Yup.ref('password'), ''], 'با رمز عبور مطابقت ندارد').required("لطفا این قسمت را پر کنید"),
        name: Yup.string().matches(/^[A-Za-z\u0600-\u06FF]+$/, "لطفا از حروف مجاز استفاده کنید"),
        lastname: Yup.string().matches(/^[A-Za-z\u0600-\u06FF]+$/, "لطفا از حروف مجاز استفاده کنید"),
        date:Yup.string().required("وارد کردن تاریخ تولد الزامی است"),
        image:Yup.mixed().required("لطفا این قسمت را پر کنید").test("size","حجم فایل باید حد اکثر 200 کیلو بایت باشد",value=>value && value.size < (100*1024)).test("format","فرمت فایل باید jpg باشد",format=>format && format.type == "image/jpeg")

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
                                name="username"
                                type="text"
                                control="input"
                                label="نام کاربری"

                            />
                            <Formikcontrol
                                formik={formik}
                                name="name"
                                type="text"
                                control="input"
                                label="نام"

                            />
                            <Formikcontrol
                                formik={formik}
                                name="lastname"
                                type="text"
                                control="input"
                                label="نام خانوادگی"

                            />
                            <Formikcontrol
                                formik={formik}
                                name="authmode"
                                type="radio"
                                control="radio"
                                label="نوع اعتبار سنجی:"
                                options={authmode}

                            />
                            {formik.values.authmode == "mobile" ?
                                <Formikcontrol
                                    formik={formik}
                                    name="mobile"
                                    type="number"
                                    control="input"
                                    label="موبایل"

                                /> :
                                <Formikcontrol
                                    formik={formik}
                                    name="email"
                                    type="email"
                                    control="input"
                                    label="ایمیل"

                                />
                            }


                            <Formikcontrol
                                formik={formik}
                                name="password"
                                type="password"
                                control="input"
                                label="رمز عبور"
                            />
                            <Formikcontrol
                                formik={formik}
                                name="confirmpassword"
                                type="password"
                                control="input"
                                label="تکرار رمز عبور"
                            />
                            <Formikcontrol
                                formik={formik}
                                name="date"
                                control="date"
                                label="تاریخ تولد:"
                            />
                            <Formikcontrol
                                formik={formik}
                                name="image"
                                control="file"
                                label="تصویر کاربر:"
                            />



                            <div>
                                <button type="submit" className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition">
                                    ثبت نام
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