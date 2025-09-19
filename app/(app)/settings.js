// app/(app)/settings.js
import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Protected from '../(app)/_protected';

export default function Settings(){
  const [v, setV] = React.useState(false);
  return (
    <Protected>
      <View style={styles.container}>
        <Text style={{fontSize:18, marginBottom:10}}>Dummy Settings</Text>
        <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', width:'80%'}}>
          <Text>Enable Notifications</Text>
          <Switch value={v} onValueChange={setV} />
        </View>
      </View>
    </Protected>
  );
}
const styles = StyleSheet.create({container:{flex:1,alignItems:'center',justifyContent:'center'}});
