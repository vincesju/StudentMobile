import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student_id, setStudentId] = useState('');
  const [full_name, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setYearLevel] = useState('');
  const [date_registered, setDateRegistered] = useState('');

  return (
    <View style={styles.container}>
      <Text>Student ID:</Text>
      <TextInput
        style={styles.input}
        value={student_id}
        onChangeText={setStudentId}
        keyboardType="numeric"
      />
      <Text>Full Name:</Text>
      <TextInput style={styles.input} value={full_name} onChangeText={setFullName} />
      <Text>Course:</Text>
      <TextInput style={styles.input} value={course} onChangeText={setCourse} />
      <Text>Year Level:</Text>
      <TextInput
        style={styles.input}
        value={year_level}
        onChangeText={setYearLevel}
        keyboardType="numeric"
      />
      <Text>Date Registered:</Text>
      <TextInput
        style={styles.input}
        value={date_registered}
        onChangeText={setDateRegistered}
        placeholder="YYYY-MM-DD"
      />
      <Button
        title="Submit"
        onPress={() =>
          navigation.navigate('Confirmation', {
            student_id,
            full_name,
            course,
            year_level,
            date_registered,
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});