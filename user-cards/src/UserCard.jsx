const UserCard = ({ val }) => {
  return (
    <div className="user-card">
      <div className="img-box">
        <img src={val.profileImage} alt="" />
      </div>

      <div className="text">
        <h1>{val.name}</h1>
        <p>{val.contact}</p>
      </div>

      <div className="btn">
        <button>Show profile</button>
      </div>
    </div>
  );
};

export default UserCard;
