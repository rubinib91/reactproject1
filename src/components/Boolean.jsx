import flower from "../assets/images/flower.jpg"


const Boolean=()=>{
    const on=true;
    const off=false;
    let a;
    const string="Eniyaa"
    const age=10
    return(
        <>
        {/* Ternary Operator value true */}
       {on?<div className="banner">
            <div className="image">
                <h2>Image displayed because Ternary Operator value  is true</h2>
            <img src={flower} alt="" />
        </div>
        </div>:<div className="banner">
            <h2>Text is displayed because Ternary Operator value is false</h2>
            </div> 
        } 
        {/* Ternary Operator value false */}
        {off?<div className="banner">
            <div className="image">
                <h2>Image displayed using Ternary Operator value  is true</h2>
            <img src={flower} alt="" />
        </div>
        </div>:<div className="banner">
            <h2>Text is displayed because Ternary Operator value is false</h2>
            </div>
}
            {/* Nullish Coleasing Operator */}
        {a??<div className="banner">
            <div className="image">
                <h2>Text is displayed because Nullish Operator value is false</h2>
        </div>
        </div>
        }
         {/* Optional Rendering */}
            
                {on&&<div className="banner">
            <h2>Text is displayed using Optional rendering because the value is True</h2>
            </div>
                }
                {off&&<div className="banner">
            <h2>No text</h2>
            </div>
                }
                {/* template literals */}
                <div className="banner">
            <h2>We use Template Literals in this to display String and values </h2>
            <h2>{`My name is ${string} and my age is ${age}`}</h2>
            </div>
        </>
    )

}
export default Boolean;