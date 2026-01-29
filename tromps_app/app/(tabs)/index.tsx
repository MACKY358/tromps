import React, {useState} from 'react';
import {ScrollView,Text, TextInput, Button} from 'react-native';

export default function Form() {
  const[fullname, setFullname] = useState<string>('');   
  const[email, setEmail] = useState<string>('');
  const[message, setMessage] = useState<string>('');

  return(
    <ScrollView contentContainerStyle={{padding:20}}>
      <Text style={{fontSize:24, fontWeight:'bold', marginBottom:20}}>Full Name</Text>  
      <TextInput
        style={{height:40, borderColor:'gray', borderWidth:1, marginBottom:20, paddingLeft:10}}
        placeholder="Enter your full name"
        value={fullname}
        onChangeText={text => setFullname(text)}
      />
      <Text style={{fontSize:24, fontWeight:'bold', marginBottom:20}}>Email</Text>  
      <TextInput
        style={{height:40, borderColor:'gray', borderWidth:1, marginBottom:20, paddingLeft:10}}
        placeholder="Enter your Email"
        value={email}
        onChangeText={text => setEmail(text)}
      />
      <Text style={{fontSize:24, fontWeight:'bold', marginBottom:20}}>Message</Text>  
      <TextInput
        style={{height:100, borderColor:'gray', borderWidth:1, marginBottom:20, paddingLeft:10, textAlignVertical:'top'}}
        placeholder="Enter your message"
        value={message}
        onChangeText={text => setMessage(text)}
        multiline={true}
        />
      <Button
        title="Submit"
        onPress={() => {
          // Handle form submission
          console.log('Full Name:', fullname);
          console.log('Email:', email);
          console.log('Message:', message);
        }}
      />  
    </ScrollView>
  )
  
}