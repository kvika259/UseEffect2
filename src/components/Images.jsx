const Images = ({list}) =>{

    const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", 
    gap: "8px",                                                 // Отступы между картинками
    listStyleType: "none",                                       // Убираем точки у <ul>
    padding: 0,
    margin: "20px 0"
  };

    const imageStyle = {
    width: "100%",
    height: "200px",       // Фиксированная высота для аккуратности
    objectFit: "contain",    // Картинки будут  заполнять блок без обрезаний
  };

    return <ul style={gridStyle}>{list.map((i,id)=><li key={id}><img src={i} style={imageStyle}/></li>)}</ul>
}

export default Images