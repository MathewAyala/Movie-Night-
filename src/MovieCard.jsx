export default function MovieCard (props){   
    console.log(props)
    return (
        <div>
            <p>Title: {props.mov.title} Genre: {props.mov.genre} Year: {props.mov.year} </p>
            <p>{props.mov.watched ? 'Watched' : 'Unwatched'} </p>
            <button onClick={() => props.onToggle(props.mov.id)}>{props.mov.watched ? 'Mark as Unwatched' : 'Mark as Watched'}</button>
            <br></br>
            <br></br>
        </div>
        
    )
}

