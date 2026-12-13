import { View, Text, TextInput } from 'react-native'
import React from 'react'

import { Formik } from 'formik'

const test = () => {
  return (
    <View>
      <Text>test</Text>
      <Formik
      initialValues={{
        email:"",
        password:""
      }}
      onSubmit={(values)=>{
        console.log(values)
      }}>
        {({values,handleChange,handleSubmit})=>
        <View>

            <TextInput 
            value={values.email}
            onChangeText={handleChange("email")}/>
            </View>}
      </Formik>
    </View>
  )
}

export default test