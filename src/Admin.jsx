import Timer from './Timer';


const Admin = () => {
    return (
        <div>
            <Timer initialSeconds={30}/>
            <Timer initialSeconds={60} />
            <Timer initialSeconds={180} />
        </div>
    );
};

export default Admin;