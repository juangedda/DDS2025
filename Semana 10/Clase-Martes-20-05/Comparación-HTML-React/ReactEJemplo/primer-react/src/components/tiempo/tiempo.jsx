// props: imagen del sol, temperatura, humedad, pais, provincia, ciudad

function Tiempo(props){
    return (
    <div>
      <img
        src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F009%2F663%2F440%2Fnon_2x%2Fsun-sun-ray-icon-transparent-free-png.png&f=1&nofb=1&ipt=1e78f981421a5e6e4bf400fd7d956c15a83daec9cef65f9eab0efda49dcb6a91"
      />
      <div className="informacion-clima">
        <h2>{props.ciudad}, {props.provincia}, {props.pais}</h2>
        <p><strong>Temperatura:</strong> {props.temperatura}°C</p>
        <p><strong>Humedad:</strong> {props.humedad}%</p>
      </div>
    </div>
    )
}

export default Tiempo