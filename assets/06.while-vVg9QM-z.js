var e=`#include <iostream>
int main() {
    char ch;
    std::cout << "文字を入力．";
    std::cout << "x で停止．\\n";
    
    do {
        std::cout << ": ";
        std::cin >> ch;
    } while (ch != 'x');
}`;export{e as default};