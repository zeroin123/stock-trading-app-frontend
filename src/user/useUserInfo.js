import {useEffect,useState} from 'react'

export const useUserInfo = ()=> {
    const [userInfo,setUserInfo] = useState(null)
    useEffect(()=>{
        const loadUserInfo = async() => {
            const response = await fetch('/user-info');
            const data = await response.json();
            setUserInfo(data.userInfo)
        }
        loadUserInfo();
    },[]);
    return [userInfo,setUserInfo]
}