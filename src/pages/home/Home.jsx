import React from 'react'
import './home.css'
import img1 from "../../assets/img/img1.png"
import img2 from "../../assets/img/img2.png"
import img3 from "../../assets/img/img3.png"
import img4 from "../../assets/img/img4.png"

const Home = () => {
    return (
        <main>
            <section>
                <img src={img1} alt="error" />
                
                <span>Заголовок H1</span>

                <p>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum mollitia maiores id recusandae voluptatem dolore repellendus doloremque, commodi ipsum enim totam possimus, maxime a nemo eum? Nisi in facilis labore!
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, aperiam repellendus molestiae magnam, rem aut consequuntur ab quaerat odit labore ducimus exercitationem natus commodi accusantium pariatur omnis accusamus, eaque architecto.
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae quia fuga quod ducimus, molestiae quas rerum. Quod, repellendus, aperiam consequuntur quasi dolor, maiores quae sit ullam cupiditate similique esse reprehenderit.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod quasi numquam laborum aut autem blanditiis optio amet repellendus animi, ducimus doloribus sed. Alias non modi quisquam nostrum.
                </p>

                <span id='text'>Выберите интересующий вас раздел</span>

                <div className="img-box">
                    <img src={img2} alt="eror not found " />
                    <img src={img3} alt="eror not found " />
                    <img src={img4} alt="eror not found " />
                </div>

                <div className="text-box">
                    <span>Заголовок H2</span>
                    <span>Заголовок H2</span>
                </div>

                <div className="conten">
                    <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, met</p>
                    
                    <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, met</p>
                </div>
            </section>
        </main>
    )
}

export default Home
