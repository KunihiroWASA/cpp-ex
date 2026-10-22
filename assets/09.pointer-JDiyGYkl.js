var e=`#include <iostream>

// person クラスを実装しなさい．


// 以下は編集しないこと．
int main() {
    person obj;       // person の定義は省略
    person *obj_ptr;  // ポインタ
    obj_ptr = &obj;    // obj のアドレスを obj_ptr に渡す

    obj_ptr->set(100);  // obj.set(100); と同じ
    std::cout << obj_ptr->get() << std::endl;

    return 0;
}`;export{e as default};