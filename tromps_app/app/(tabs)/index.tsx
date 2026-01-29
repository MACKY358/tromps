import React, { useState } from 'react';
import {
  View,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  Button,
} from 'react-native';
import styles from './style';



export default function Form() {
  const [fullname, setFullname] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.text}>Hello Expo!</Text>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Click Me</Text>
      </Pressable>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        value={fullname}
        onChangeText={setFullname}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Message</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Enter your message"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <Button
        title="Submit"
        onPress={() => {
          console.log('Full Name:', fullname);
          console.log('Email:', email);
          console.log('Message:', message);
        }}
      />
    </ScrollView>
  );
}