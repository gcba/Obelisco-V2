import Image from 'next/image';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

import CodeBox from '@/components/CodeBox';
import LinkClient from '@/components/LinkClient';
import Tabs from '@/components/Tabs';
import ComponentHeader from '@/components/Template/ComponentHeader';

import {
  HIGHLIGHTED_BANNER_BACKGROUND,
  HIGHLIGHTED_BANNER_ACTIONABLE_ITEMS,
  HIGHLIGHTED_BANNER_VIDEOS,
  HIGHLIGHTED_BANNER_NO_MEDIA,
  HIGHLIGHTED_VERTICAL_BACKGROUND,
  HIGHLIGHTED_VERTICAL_ACTIONABLE_ITEMS,
  HIGHLIGHTED_VERTICAL_VIDEO,
  HIGHLIGHTED_VERTICAL_NO_MEDIA,
  HIGHLIGHTED_CONTAINER,
  HIGHLIGHTED_DEGRADE,
  HIGHLIGHTED_DEGRADE_INVERTED,
  HIGHLIGHTED_DEGRADE_NO_MEDIA,
} from './code-views';

const basePath = '/Obelisco-V2';

const ZoomContainer = ({ children }: React.PropsWithChildren) => <div style={{ zoom: 0.5 }}>{children}</div>;

const HighlightedDocs: React.FC = () => {
  const SECTIONS_DEV = [
    {
      title: 'Destacado banner',
      firstTitle: true,
    },
    {
      subtitle: 'Fondos',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_BANNER_BACKGROUND}>
            <ZoomContainer>
              <div className="panel-horizontal-content">
                <div className="panel-horizontal panel-inverted">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content bg-light">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content bg-dark">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Accionables',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_BANNER_ACTIONABLE_ITEMS}>
            <ZoomContainer>
              <div className="panel-horizontal-content">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content bg-light">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-secondary btn-lg" download="">
                        <span className="material-symbols-rounded" aria-hidden="true">
                          file_download
                        </span>
                        Descargar
                      </LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="external">Enlace externo</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content bg-light">
                <div className="panel-horizontal">
                  <Image
                    src={`${basePath}/images/destacado.jpg`}
                    alt="descripción de imagen"
                    className="panel-img"
                    width={538}
                    height={304}
                  ></Image>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="list-group-item item-sm">
                        <span className="material-symbols-rounded o-icon" aria-hidden="true">
                          info
                        </span>
                        <div className="access-content">
                          <span className="access-title">Acceso</span>
                        </div>
                      </LinkClient>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Con vídeo',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_BANNER_VIDEOS}>
            <ZoomContainer>
              <div className="panel-horizontal-content">
                <div className="panel-horizontal">
                  <p className="sr-only">Buenos Aires se escribe en plural</p>
                  <video className="panel-img" controls>
                    <source src={`${basePath}/images/videoBuenosAires.mp4`} type="video/mp4" />
                    <track src={`${basePath}/images/videoBuenosAires.vtt`} default kind="captions" srcLang="es" />
                    <p>
                      Su navegador no soporta vídeos HTML5. Puedes ver el video haciendo clic en
                      <a href={`${basePath}/images/videoBuenosAires.mp4`}>este enlace</a>.
                    </p>
                  </video>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="panel-horizontal-content">
                <div className="panel-horizontal">
                  <iframe
                    className="panel-img"
                    src="https://www.youtube.com/embed/sXE613Oaxvc?si=iWSX1erqQxXOLojw"
                    title="Buenos Aires se escribe en plural"
                    frameBorder={0}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Sin multimedia',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_BANNER_NO_MEDIA}>
            <ZoomContainer>
              <div className="panel-horizontal-content">
                <div className="panel-horizontal">
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <div className="panel-horizontal-content bg-light">
                <div className="panel-horizontal">
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
              <div className="panel-horizontal-content bg-dark">
                <div className="panel-horizontal">
                  <div className="panel-body">
                    <h2 className="panel-title">Título del destacado</h2>
                    <p className="panel-text">
                      Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                      negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                      No puede contener negritas ni enlaces
                    </p>
                    <div className="panel-footer">
                      <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                      <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      title: 'Destacado conjunto',
    },
    {
      subtitle: 'Fondos',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_VERTICAL_BACKGROUND}>
            <ZoomContainer>
              <div className="container">
                <div className="highlighted-items-2">
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar, el contenido, para garantizar
                          Lorem ipsum dolor sit amet.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-light">Botón</LinkClient>
                          <LinkClient className="btn btn-outline-light">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical bg-light">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body bg-light">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar, el contenido, para garantizar
                          Lorem ipsum dolor sit amet.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary">Botón</LinkClient>
                          <LinkClient className="btn btn-outline-primary">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar, el contenido, para garantizar
                          Lorem ipsum dolor sit amet.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary">Botón</LinkClient>
                          <LinkClient className="btn btn-outline-primary">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Accionables',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_VERTICAL_ACTIONABLE_ITEMS}>
            <ZoomContainer>
              <div className="container">
                <div className="highlighted-items-2">
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-light">Botón</LinkClient>
                          <LinkClient className="btn btn-outline-light">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="list-group-item item-sm">
                            <span className="material-symbols-rounded o-icon" aria-hidden="true">
                              info
                            </span>
                            <div className="access-content">
                              <span className="access-title">Acceso</span>
                            </div>
                          </LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-light btn-lg" download="">
                            <span className="material-symbols-rounded" aria-hidden="true">
                              file_download
                            </span>
                            Descargar
                          </LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <Image
                        src={`${basePath}/images/destacado.jpg`}
                        alt="descripción de imagen"
                        className="panel-img"
                        width={538}
                        height={304}
                      ></Image>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">
                          Este es el titulo del destacado que puede contener hasta 2 líneas de texto.
                        </h2>
                        <p className="panel-text mb-0">
                          Esta es la descripción del destacado que puede contener hasta 3 líneas de texto. Si se excede
                          de este límite, el texto de la descripción se va a truncar.
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="external link-white">Enlace externo</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Con vídeo',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_VERTICAL_VIDEO}>
            <ZoomContainer>
              <div className="container">
                <div className="highlighted-items-2">
                  <div className="col">
                    <div className="panel-vertical bg-dark">
                      <video className="panel-img" controls>
                        <source src={`${basePath}/images/videoBuenosAires.mp4`} type="video/mp4" />
                        <track src={`${basePath}/images/videoBuenosAires.vtt`} default kind="captions" srcLang="es" />
                        <p>
                          Su navegador no soporta vídeos HTML5. Puedes ver el video haciendo clic en
                          <a href={`${basePath}/images/videoBuenosAires.mp4`}>este enlace</a>.
                        </p>
                      </video>
                      <div className="panel-body-dark">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical bg-light">
                      <iframe
                        className="panel-img"
                        src="https://www.youtube.com/embed/sXE613Oaxvc?si=iWSX1erqQxXOLojw"
                        title="Buenos Aires se escribe en plural"
                        frameBorder={0}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>
                      <div className="panel-body bg-light">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical">
                      <iframe
                        className="panel-img"
                        src="https://www.youtube.com/embed/sXE613Oaxvc?si=iWSX1erqQxXOLojw"
                        title="Buenos Aires se escribe en plural"
                        frameBorder={0}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>
                      <div className="panel-body">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Sin multimedia',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_VERTICAL_NO_MEDIA}>
            <ZoomContainer>
              <div className="container">
                <div className="highlighted-items-2">
                  <div className="col">
                    <div className="panel-vertical">
                      <div className="panel-body-dark panel-sin-multimedia-v">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical">
                      <div className="panel-body bg-light panel-sin-multimedia-v">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="panel-vertical">
                      <div className="panel-body panel-sin-multimedia-v">
                        <h2 className="panel-title">Título del destacado</h2>
                        <p className="panel-text">
                          Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede
                          contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de
                          pocas líneas. No puede contener negritas ni enlaces
                        </p>
                        <div className="panel-footer">
                          <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ZoomContainer>
          </CodeBox>
        </>
      ),
    },
    {
      title: 'Destacado container',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_CONTAINER}>
            <div className="container">
              <ZoomContainer>
                <div className="panel-horizontal-content panel-horizontal-container">
                  <div className="panel-horizontal">
                    <Image
                      src={`${basePath}/images/destacado.jpg`}
                      alt="descripción de imagen"
                      className="panel-img"
                      width={538}
                      height={304}
                    ></Image>
                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                      </div>
                    </div>
                  </div>
                </div>
                <br />
                <div className="panel-horizontal-content panel-horizontal-container bg-light">
                  <div className="panel-horizontal ">
                    <Image
                      src={`${basePath}/images/destacado.jpg`}
                      alt="descripción de imagen"
                      className="panel-img"
                      width={538}
                      height={304}
                    ></Image>

                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-primary btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-primary btn-lg">Botón</LinkClient>
                      </div>
                    </div>
                  </div>
                </div>
                <br />
                <div className="panel-horizontal-content panel-horizontal-container bg-dark">
                  <div className="panel-horizontal  panel-inverted">
                    <Image
                      src={`${basePath}/images/destacado.jpg`}
                      alt="descripción de imagen"
                      className="panel-img"
                      width={538}
                      height={304}
                    ></Image>

                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                      </div>
                    </div>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Destacado con degrade',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_DEGRADE}>
            <div className="container">
              <ZoomContainer>
                <div className="panel-horizontal-content panel-horizontal-container bg-gradient-blue ">
                  <div className="panel-horizontal">
                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                      </div>
                    </div>

                    <Image
                      // src={`${basePath}/images/highlighted/destacado_container_2_332.png`}
                      // src={`${basePath}/images/highlighted/destacado_multimedia_container.png`}
                      src={`${basePath}/images/highlighted/destacado_multimedia_container_353_450.png`}
                      alt="descripción de imagen"
                      className="panel-img panel-img-edge"
                      width={538}
                      height={304}
                    ></Image>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Invertido',
      content: (
        <>
          <p className="text-md">
            Para invertir un Destacado <strong>horizontal</strong> se utiliza la clase: <code>{'panel-inverted'}</code>
          </p>
          <p className="text-md mb-3">
            <code>{'<div class="panel-horizontal panel-inverted">'}</code>
          </p>
          <CodeBox codeHTML={HIGHLIGHTED_DEGRADE_INVERTED}>
            <div className="container">
              <ZoomContainer>
                <div className="panel-horizontal-content panel-horizontal-container bg-gradient-blue ">
                  <div className="panel-horizontal panel-inverted">
                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                      </div>
                    </div>

                    <Image
                      src={`${basePath}/images/highlighted/destacado_container_2_332.png`}
                      alt="descripción de imagen"
                      className="panel-img"
                      width={538}
                      height={304}
                    ></Image>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
    {
      subtitle: 'Sin multimedia',
      content: (
        <>
          <CodeBox codeHTML={HIGHLIGHTED_DEGRADE_NO_MEDIA}>
            <div className="container">
              <ZoomContainer>
                <div className="panel-horizontal-content panel-horizontal-container bg-gradient-blue">
                  <div className="panel-horizontal">
                    <div className="panel-body">
                      <h2 className="panel-title">Título del destacado</h2>
                      {/* <h2 className="panel-title">
                        Título del destacado Título del destacado Título del destacado Título del destacado Título del
                        destacado Título del destacado Título del destacado Título del destacado Título del destacado
                      </h2> */}
                      <p className="panel-text">
                        Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas.
                        {/* No puede contener
                        negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser breve y conciso, de pocas
                        líneas. No puede contener negritas ni enlaces. No puede contener negritas ni enlaces. Este es el
                        cuerpo de un destacado. Debe ser breve y conciso, de pocas líneas. No puede contener negritas ni
                        enlaces. No puede contener negritas ni enlaces. Este es el cuerpo de un destacado. Debe ser
                        breve y conciso, de pocas líneas. No puede contener negritas ni enlaces */}
                      </p>
                      <div className="panel-footer">
                        <LinkClient className="btn btn-light btn-lg">Botón</LinkClient>
                        <LinkClient className="btn btn-outline-light btn-lg">Botón</LinkClient>
                      </div>
                    </div>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
  ];

  const SECTION_UX = [
    {
      title: 'Uso',
      firstTitle: true,
      content: (
        <>
          <div>
            <p className="text-xl">Cuándo usar</p>
            <ul className="list-informative-bullet">
              <li>Para resaltar un contenido, servicio o campaña prioritaria dentro de la página.</li>
              <li>
                Para dirigir a la persona usuaria hacia una acción concreta. El destacado siempre lleva al menos una
                acción: un botón, una descarga o un enlace.
              </li>
              <li>Para acompañar un mensaje con una imagen que aporte contexto.</li>
            </ul>
          </div>
          <div className="list-informative" style={{ marginTop: '32px' }}>
            <p className="text-xl">Cuándo no usar</p>
            <ul className="list-informative-bullet">
              <li>Cuando el contenido no tiene prioridad sobre el resto de la página.</li>
              <li>Cuando el contenido no lleva a ninguna acción. El destacado siempre tiene accionables.</li>
              <li>Para listar varios contenidos del mismo nivel. En ese caso, usá Tarjetas.</li>
              <li>Para comunicar un aviso o un mensaje del sistema. En ese caso, usá Alertas o Banner.</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      title: 'Tipos',
    },
    {
      subtitle: 'Banner',
      content: (
        <>
          <p className="text-md mb-4">
            Muestra un solo contenido destacado con imagen, título, descripción y acciones. Se usa para resaltar un
            servicio, una campaña o un contenido prioritario de la página. Puede ir con o sin imagen.
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_1.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Conjunto',
      content: (
        <>
          <p className="text-md mb-4">
            Muestra dos destacados, uno al lado del otro, cada uno con imagen, título, descripción y acciones. Se usa
            cuando hay dos contenidos con la misma prioridad. Siempre va de a dos:{' '}
            <strong>nunca se usa un destacado conjunto solo.</strong>
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_2.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      title: 'Contenido',
      content: (
        <>
          <p className="text-md">Recomendaciones para cada elemento del destacado.</p>
        </>
      ),
    },
    {
      subtitle: 'Imagen',
      content: (
        <>
          <p className="text-md">
            Usá una imagen que aporte contexto al mensaje. Formatos JPG, PNG o WebP optimizados.
          </p>
        </>
      ),
    },
    {
      subtitle: 'Título',
      content: (
        <>
          <p className="text-md">Breve y directo. Nombra el contenido que se destaca. </p>
        </>
      ),
    },
    {
      subtitle: 'Descripción',
      content: (
        <>
          <p className="text-md">Amplía el título en pocas líneas. Evitá repetir lo que ya dice el título.</p>
        </>
      ),
    },
    {
      subtitle: 'Acciones',
      content: (
        <>
          <p className="text-md">Obligatorias. Puede llevar uno de estos accionables:</p>
          <ul className="list-informative-bullet">
            <li>
              1 botón: para una acción concreta dentro del sitio, como inscribirse, iniciar un trámite o conocer un
              servicio.
            </li>
            <li>
              2 botones: cuando hay una acción principal y una alternativa. El primario va primero y el secundario
              después.
            </li>
            <li>Botón de descarga: para descargar un único archivo, por ejemplo un PDF.</li>
            <li>Enlace: para dirigir a un sitio externo a buenosaires.gob.ar. Indica que se abre en otra pestaña.</li>
          </ul>

          <p className="text-md mb-4">
            En mobile, los botones ocupan todo el ancho y se apilan; el enlace mantiene el ancho de su texto.
          </p>

          <Image
            src={`${basePath}/images/destacado/destacado_3.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
  ];

  const SPECS = [
    {
      title: 'Anatomía',
      firstTitle: true,
      content: (
        <>
          <Image
            src={`${basePath}/images/destacado/destacado_4.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid mt-3"
          />

          <div className="responsive-scroll mt-4" tabIndex={0}>
            <table className="table">
              <thead>
                <tr>
                  <th scope="col" className="tb-text">
                    Elemento
                  </th>
                  <th scope="col" className="tb-text">
                    Carácter
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Contenedor</td>
                  <td>
                    Agrupa el contenido y aplica el fondo (claro, oscuro, gradiente o sin fondo). Solo aparece en la
                    disposición En contenedor.
                  </td>
                </tr>
                <tr>
                  <td>2. Imagen </td>
                  <td>Opcional. Imagen que aporta contexto al mensaje.</td>
                </tr>
                <tr>
                  <td>3. Título</td>
                  <td>Obligatorio. Nombra el contenido que se destaca.</td>
                </tr>
                <tr>
                  <td>4. Descripción</td>
                  <td>Obligatoria. Amplía el título en pocas líneas.</td>
                </tr>
                <tr>
                  <td>5. Acciones</td>
                  <td>Obligatorias. Pueden ser 1 o 2 botones, un botón de descarga o un enlace.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      title: 'Variantes',
      content: (
        <>
          <p className="text-md">
            El destacado varía según el dispositivo, el tipo, la imagen, el fondo, la ubicación de la imagen y la
            disposición.
          </p>
        </>
      ),
    },
    {
      subtitle: 'Dispositivo: Desktop / Tablet / Mobile',
      content: (
        <>
          <p className="text-md mb-4">
            Cada variante tiene versión Desktop, Tablet y Mobile. En Tablet y Mobile la ubicación de la imagen es fija
            (Default). En Mobile, los botones (1 o 2 CTA y descarga) ocupan todo el ancho y se apilan con el primario
            arriba. El enlace mantiene el ancho de su texto.{' '}
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_5.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Tipo: Banner / Conjunto',
      content: (
        <>
          <p className="text-md mb-4">
            Banner muestra un solo destacado. Conjunto va siempre de a dos, uno al lado del otro, y solo existe en ancho
            completo.
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_6.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Multimedia: Con imagen / Sin imagen',
      content: (
        <>
          <p className="text-md mb-4">El destacado puede llevar una imagen o mostrar solo el texto y las acciones.</p>
          <Image
            src={`${basePath}/images/destacado/destacado_7.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Fondo',
      content: (
        <>
          <p className="text-md mb-4">
            Light (claro), Dark (oscuro), Gradiente o Sin fondo. Gradiente solo existe en contenedor y no está
            disponible para Conjunto.
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_8.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Ubicación de la imagen: Izquierda / Derecha',
      content: (
        <>
          <p className="text-md mb-4">En Desktop, la imagen puede ir a la izquierda o a la derecha del texto.</p>
          <Image
            src={`${basePath}/images/destacado/destacado_9.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      subtitle: 'Disposición: Ancho completo / En contenedor',
      content: (
        <>
          <p className="text-md mb-4">
            Define si el destacado ocupa todo el ancho o se muestra dentro de un contenedor.
          </p>
          <Image
            src={`${basePath}/images/destacado/destacado_10.svg`}
            alt="Ejemplo de destacado ban ner"
            width="800"
            height="200"
            className="img-fluid"
          />
        </>
      ),
    },
  ];

  const ACCESSIBILITY = [
    {
      title: 'Navegación alternativa',
      firstTitle: true,
      content: (
        <>
          <p className="text-md mb-4">
            El componente de accesos está construido para ser accesible mediante navegación por teclado y reconocible
            por lectores de pantalla.
          </p>
          <span className="badge badge-s-default ms-1">TAB</span>
          <span className="badge badge-s-default">ENTER</span>
          <p className="text-md mb-4 mt-2">
            Utilizando el <i>tab</i> la persona usuaria puede navegar a través de elementos de la interfaz. Acciones
            como cerrar o activar botones se pueden realizar con las teclas <i>Enter</i> o <i>space</i>.
          </p>

          <Image
            src={`${basePath}/images/access/accesos_accesibilidad.svg`}
            alt="Navegacion alternativa de los accesos"
            width="738"
            height="400"
            className="img-fluid"
          />
        </>
      ),
    },
    {
      title: 'Etiquetado descriptivo',
      content: (
        <>
          <p className="text-md   pt-2">
            El destacado está construido para ser accesible mediante navegación por teclado y reconocible por lectores
            de pantalla. Solo las acciones reciben el foco.
          </p>
          <p className="text-md">
            El atributo <i>role=&quot;alert&quot;</i> informa al lector de pantalla que el contenido es importante y
            requiere atención inmediata. Se anuncian automáticamente sin necesidad de que el foco del teclado se
            desplace al elemento.
          </p>
          {/* <SyntaxHighlighter language="html" style={dracula} wrapLongLines>
            {ACCESS_ACCESSIBILITY}
          </SyntaxHighlighter> */}
          <p className="text-md mt-4 mb-3">
            Cuando la alerta tenga un título y una descripción, ambos deben estar correctamente asociados. Se recomienda
            usar <i>aria-labelledby</i> y <i>aria-describedby</i> para garantizar una lectura secuencial.
          </p>
          {/* <SyntaxHighlighter language="html" style={dracula} wrapLongLines>
            {ACCESS_ACCESSIBILITY_2}
          </SyntaxHighlighter> */}
        </>
      ),
    },
    {
      title: 'Criterios WCAG aplicados',
      content: (
        <>
          <a
            className="external"
            href="https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Success Criterion 1.3.1 Info and Relationships (Level A)
          </a>
          <p>
            La información, la estructura y las relaciones transmitidas a través de la presentación pueden determinarse
            mediante programación o están disponibles en el texto.
          </p>

          <a
            className="external"
            href="https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast"
            target="_blank"
            rel="noopener noreferrer"
          >
            Success Criterion 1.4.11 Non-Text Contrast (Level AA)
          </a>
          <p>
            La presentación visual de elementos de la interfaz de usuario y objetos gráficos tiene por lo menos una
            relación de contraste de 3:1 con respecto a los colores adyacentes.{' '}
          </p>

          <a
            className="external"
            href="https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Success Criterion 2.1.1 Keyboard (Level A){' '}
          </a>
          <p>Todas las funcionalidades del contenido se puede operar a través de una interfaz de teclado.</p>

          <a
            className="external"
            href="https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Success Criterion 2.4.7 Focus Visible (Level AA){' '}
          </a>
          <p>
            Cualquier interfaz de usuario operable por teclado tiene un modo de operación donde el indicador de enfoque
            del teclado es visible. Cuando utiliza un teclado para navegar por los componentes, los enlaces tienen un
            subrayado visible y un recuadro <i>outline</i> que indica que los enlaces son interactivos.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <ComponentHeader
        title="Destacado"
        description={[
          'Los destacados permiten resaltar contenido relevante que requiere un nivel jerárquico mayor al resto de la información. Se usa para captar la atención de la persona usuaria incorporando imágenes, accionables y otros elementos interactivos.',
        ]}
      />
      <Tabs
        sectionDev={SECTIONS_DEV}
        sectionUx={SECTION_UX}
        customSections={[
          {
            title: 'Especificaciones',
            id: 'section-specs',
            sectionContent: SPECS,
          },
          {
            title: 'Accesibilidad',
            id: 'accessibility',
            sectionContent: ACCESSIBILITY,
          },
        ]}
      />{' '}
    </>
  );
};

export default HighlightedDocs;
