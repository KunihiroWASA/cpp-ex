var e=`#include <iostream>
using namespace std;

#define SIZE 4

class String {
  public:
    char *str;
    String() {
        str = new char[SIZE];
        str[0] = 'H';
        str[1] = 'i';
        str[2] = '!';
        str[3] = '\\0';
    }

    String(const String &s) {
        str = new char[SIZE];
        str[0] = s.str[0];
        str[1] = s.str[1];
        str[2] = s.str[2];
        str[3] = s.str[3];
    }

    ~String() {
        delete [] str;
    }
};

void show(String s) {
    for (size_t i = 0; i < SIZE; i++) {
        cout << s.str[i];
    }
}

int main() {
    String hello;
    show(hello);

    return 0;
}`;export{e as default};