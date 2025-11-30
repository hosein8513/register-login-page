import React, { Fragment } from 'react';
import { Field, ErrorMessage } from 'formik';
import Personalerror from '../src/Personalerror';

const Radio = ({ label, name, options }) => {
  return (
    <div className="flex flex-col w-full mb-3">
      <label className="mb-1">{label}</label>
      <Field name={name}>
        {({ field, form }) => (
          <div className="flex gap-4">
            {options.map((o) => (
              <Fragment key={o.id}>
                <input
                  type="radio"
                  id={o.id}
                  name={name}
                  value={o.id}
                  checked={field.value === o.id}
                  onChange={() => form.setFieldValue(name, o.id)}
                  className="w-4 h-4"
                />
                <label htmlFor={o.id}>{o.value}</label>
              </Fragment>
            ))}
          </div>
        )}
      </Field>
      <ErrorMessage name={name} component={Personalerror} />
    </div>
  );
};

export default Radio;
