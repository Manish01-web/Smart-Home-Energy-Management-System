import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';

import {
  getSystemStatistics,
  getRoleDistribution,
  getAllUsers,
  deleteUser,
  updateUserRole
} from '../src/services/adminApi';

export default function AdminScreen() {

  const [stats, setStats] = useState<any>(null);
  const [roles, setRoles] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
    loadRoles();
    loadUsers();
  }, []);

  const loadStats = async () => {
    try {
        const token = await AsyncStorage.getItem('token')
        console.log('TOKEN FROM STORAGE:', token);
        const response = await getSystemStatistics();
        console.log(response.data);
        setStats(response.data);
    } catch(error){
        console.log(error);
    }
   };

    const loadRoles = async () => {
        try {
            const response =
            await getRoleDistribution();
            console.log(
                'ROLE DATA:',
                response.data
            );
            setRoles(response.data);
        } catch(error){
            console.log(error);
        }
    };

    const loadUsers = async () => {
        try {
            const response = await getAllUsers();
            console.log(response.data);
            setUsers(response.data);
        } catch(error){
            console.log(error);
        }
    };

    const handleDeleteUser = async (userId: number) => {
        try {
            await deleteUser(userId);
            alert('User Deleted Successfully');
            loadUsers(); // refresh list
        } catch (error) {
            console.log(error);
            alert('Failed to Delete User');
        }
    };

    const handleRoleChange = async (userId: number,role: string) => {
        try {
            await updateUserRole(
                userId,
                role
            );
            alert(
                'Role Updated Successfully'
            );
            loadUsers();
        } catch (error) {
            console.log(error);
            alert(
                'Failed To Update Role'
            );
        }
    };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Admin Dashboard
      </Text>

      <View style={styles.card}>
        <Text>Total Users</Text>
        <Text style={styles.number}>
          {stats?.totalUsers ?? 0}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Total Devices</Text>
        <Text style={styles.number}>
          {stats?.totalDevices ?? 0}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Total Installations</Text>
        <Text style={styles.number}>
          {stats?.totalInstallations ?? 0}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Active Users</Text>
        <Text style={styles.number}>
            {stats?.activeUsers ?? 0}
        </Text>
       </View>

      <View style={styles.card}>
        <Text>Total Energy Consumption</Text>
        <Text style={styles.number}>
            {stats?.totalEnergyConsumption?.toFixed(2) ?? 0}
        </Text>
       </View>

        <Text
            style={{
            fontSize:22,
            fontWeight:'bold',
            marginVertical:20
            }}
            >
            Role Distribution
        </Text>

        <View style={styles.card}>
            <Text>Admins</Text>
            <Text style={styles.number}>
                {roles?.ADMIN ?? 0}
            </Text>
        </View>

        <View style={styles.card}>
            <Text>Homeowners</Text>
            <Text style={styles.number}>
                {roles?.HOMEOWNER ?? 0}
            </Text>
        </View>

        <View style={styles.card}>
            <Text>Technicians</Text>
            <Text style={styles.number}>
                {roles?.TECHNICIAN ?? 0}
            </Text>
        </View>

        <TouchableOpacity
    style={{
        backgroundColor: '#10B981',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    }}
    onPress={() =>
        router.push('/installations-admin')
    }
>
    <Text
        style={{
            color: 'white',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 16,
        }}
    >
        Installation Management
    </Text>
</TouchableOpacity>

        <Text
            style={{
                fontSize:22,
                fontWeight:'bold',
                marginVertical:20
            }}
        >
         Users
        </Text>

        

        {
            users.map((user) => (
                <View
                    key={user.id}
                    style={styles.card}
                >
                    <Text>{user.username}</Text>

                    <Text>{user.email}</Text>

                    <TouchableOpacity
                        style={{
                            marginTop: 15,
                            backgroundColor: 'red',
                            padding: 10,
                            borderRadius: 8,
                        }}
                        onPress={() => {

                            Alert.alert(
                                'Delete User',
                                `Delete ${user.username}?`,
                                [
                                    {
                                        text: 'Cancel',
                                        style: 'cancel'
                                    },
                                    {
                                        text: 'Delete',
                                        style: 'destructive',
                                        onPress: () =>
                                            handleDeleteUser(user.id)
                                    }
                                ]
                            );

                        }}
                    >
                        <Text
                            style={{
                                color: 'white',
                                textAlign: 'center',
                                fontWeight: 'bold'
                            }}
                        >
                            Delete User
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            backgroundColor: '#2563EB',
                            padding: 10,
                            borderRadius: 8,
                            marginTop: 10
                        }}
                        onPress={() =>
                            handleRoleChange(
                              user.id,
                              'ROLE_ADMIN'
                            )
                        }
                    >
                        <Text
                          style={{
                            color: 'white',
                            textAlign: 'center'
                          }}
                        >
                            Make Admin
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                          backgroundColor: '#16A34A',
                          padding: 10,
                          borderRadius: 8,
                          marginTop: 10
                        }}
                        onPress={() =>
                          handleRoleChange(
                            user.id,
                            'ROLE_TECHNICIAN'
                          )
                        }
                    >
                        <Text
                          style={{
                            color: 'white',
                            textAlign: 'center'
                          }}
                        >
                          Make Technician
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={{
                        backgroundColor: '#F59E0B',
                        padding: 10,
                        borderRadius: 8,
                        marginTop: 10
                      }}
                      onPress={() =>
                        handleRoleChange(
                          user.id,
                          'ROLE_HOMEOWNER'
                        )
                      }
                    >
                      <Text
                        style={{
                          color: 'white',
                          textAlign: 'center'
                        }}
                      >
                        Make Homeowner
                      </Text>
                    </TouchableOpacity>

                </View>
            ))
        }

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fff',
    padding:20
  },

  heading:{
    fontSize:28,
    fontWeight:'bold',
    marginBottom:20
  },

  card:{
    backgroundColor:'#f4f4f4',
    padding:20,
    marginBottom:15,
    borderRadius:10
  },

  number:{
    fontSize:24,
    fontWeight:'bold',
    marginTop:10
  }
});